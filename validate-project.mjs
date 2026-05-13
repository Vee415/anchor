#!/usr/bin/env node

/**
 * validate-project.mjs -- Verify a user's project is safe to write to.
 *
 * Usage: node validate-project.mjs /path/to/project
 *
 * Checks:
 * - Path exists and is a directory
 * - Path is not the anchor repo itself
 * - Detects language, framework, entry points
 *
 * Output: JSON to stdout
 * Exit: 0 = safe, 1 = unsafe or not found
 */

import { existsSync, statSync, readdirSync, readFileSync } from 'fs';
import { join, resolve } from 'path';

const projectPath = process.argv[2];

if (!projectPath) {
  console.error('Usage: node validate-project.mjs <project-path>');
  process.exit(1);
}

const absPath = resolve(projectPath);
const result = { path: absPath, safe: false, checks: {} };

// Check 1: Path exists and is a directory
try {
  const stat = statSync(absPath);
  if (!stat.isDirectory()) {
    result.checks.pathExists = { ok: false, message: 'Path exists but is not a directory' };
    console.log(JSON.stringify(result, null, 2));
    process.exit(1);
  }
  result.checks.pathExists = { ok: true };
} catch {
  result.checks.pathExists = { ok: false, message: 'Path does not exist' };
  console.log(JSON.stringify(result, null, 2));
  process.exit(1);
}

// Check 2: Not the anchor repo itself
const anchorMarkers = ['CLAUDE.md', 'modes', 'data', 'config'];
const hasAnchorMarkers = anchorMarkers.every(marker =>
  existsSync(join(absPath, marker))
);
if (hasAnchorMarkers && existsSync(join(absPath, '.claude', 'skills', 'anchor', 'SKILL.md'))) {
  result.checks.notAnchorRepo = { ok: false, message: 'Path appears to be the anchor repo itself. Specify your project path, not the anchor repo.' };
  console.log(JSON.stringify(result, null, 2));
  process.exit(1);
}
result.checks.notAnchorRepo = { ok: true };

// Check 3: Detect project structure
const detection = { language: null, framework: null, entryPoints: [], testFramework: null };

// Language detection
if (existsSync(join(absPath, 'package.json'))) {
  detection.language = 'javascript/typescript';
  try {
    const pkg = JSON.parse(readFileSync(join(absPath, 'package.json'), 'utf8'));
    const deps = { ...pkg.dependencies, ...pkg.devDependencies };
    if (deps.typescript || existsSync(join(absPath, 'tsconfig.json'))) {
      detection.language = 'typescript';
    }
    if (deps.react || deps.next) detection.framework = 'react/next';
    else if (deps.express || deps.fastify) detection.framework = 'node-server';
    else if (deps.vue) detection.framework = 'vue';
    else if (deps.svelte) detection.framework = 'svelte';
    if (deps.jest || deps.vitest) detection.testFramework = deps.vitest ? 'vitest' : 'jest';
    if (pkg.main) detection.entryPoints.push(pkg.main);
    if (pkg.scripts?.start) detection.entryPoints.push(pkg.scripts.start);
  } catch { /* package.json exists but couldn't parse */ }
} else if (existsSync(join(absPath, 'requirements.txt')) || existsSync(join(absPath, 'pyproject.toml'))) {
  detection.language = 'python';
  if (existsSync(join(absPath, 'pyproject.toml'))) detection.framework = 'python-modern';
  if (existsSync(join(absPath, 'manage.py'))) detection.framework = 'django';
  if (existsSync(join(absPath, 'app.py')) || existsSync(join(absPath, 'main.py'))) detection.entryPoints.push('app.py or main.py');
} else if (existsSync(join(absPath, 'go.mod'))) {
  detection.language = 'go';
  if (existsSync(join(absPath, 'main.go'))) detection.entryPoints.push('main.go');
} else if (existsSync(join(absPath, 'Cargo.toml'))) {
  detection.language = 'rust';
  if (existsSync(join(absPath, 'src', 'main.rs'))) detection.entryPoints.push('src/main.rs');
}

// Check for anchor subfolder
if (existsSync(join(absPath, 'anchor'))) {
  result.checks.anchorSubfolder = { ok: true, message: 'anchor/ subfolder exists' };
  if (existsSync(join(absPath, 'anchor', 'project.md'))) {
    result.checks.projectMd = { ok: true, message: 'project.md found' };
  } else {
    result.checks.projectMd = { ok: false, message: 'project.md not found in anchor/ subfolder' };
  }
  if (existsSync(join(absPath, 'anchor', 'skills.md'))) {
    result.checks.skillsMd = { ok: true, message: 'skills.md found' };
  } else {
    result.checks.skillsMd = { ok: false, message: 'skills.md not found in anchor/ subfolder' };
  }
  if (existsSync(join(absPath, 'anchor', 'background.md'))) {
    result.checks.backgroundMd = { ok: true, message: 'background.md found' };
  } else {
    result.checks.backgroundMd = { ok: false, message: 'background.md not found (optional but recommended for better Socratic questions)' };
  }
} else {
  result.checks.anchorSubfolder = { ok: false, message: 'anchor/ subfolder not found -- will need to be created' };
}

result.detection = detection;
result.safe = true;
result.checks.safe = { ok: true };

console.log(JSON.stringify(result, null, 2));
process.exit(0);