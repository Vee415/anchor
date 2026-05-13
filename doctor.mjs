#!/usr/bin/env node

/**
 * doctor.mjs -- Health check for all required anchor files.
 *
 * Usage: node doctor.mjs
 *
 * Checks:
 * - config/profile.yml exists and has project_path
 * - modes/_profile.md exists
 * - data/curriculum.md exists and is non-empty
 * - data/knowledge-map.md exists and is non-empty
 * - data/sessions/ directory exists
 * - {project_path}/anchor/project.md exists
 * - {project_path}/anchor/skills.md exists
 *
 * Output: JSON to stdout
 * Exit: 0 if all checks pass, 1 if any fail
 */

import { existsSync, readFileSync } from 'fs';
import { join, resolve } from 'path';
import yaml from 'js-yaml';
const yamlParse = yaml.load;

const root = import.meta.dirname;
const result = { checks: {}, allOk: true };

// Check 1: config/profile.yml
const profileYml = join(root, 'config', 'profile.yml');
if (existsSync(profileYml)) {
  try {
    const content = readFileSync(profileYml, 'utf8');
    const config = yamlParse(content);
    if (config?.project?.path && config.project.path.trim()) {
      result.checks.profileYml = { ok: true, message: 'config/profile.yml exists and has project_path' };

      // Check project_path validity
      const projPath = resolve(config.project.path);
      if (existsSync(projPath)) {
        result.checks.projectPath = { ok: true, message: `project_path points to: ${projPath}` };

        // Check project-level files
        const anchorDir = join(projPath, 'anchor');
        if (existsSync(join(anchorDir, 'project.md'))) {
          result.checks.projectMd = { ok: true, message: 'project.md found' };
        } else {
          result.checks.projectMd = { ok: false, message: 'project.md not found in project anchor/ folder' };
          result.allOk = false;
        }

        if (existsSync(join(anchorDir, 'skills.md'))) {
          result.checks.skillsMd = { ok: true, message: 'skills.md found' };
        } else {
          result.checks.skillsMd = { ok: false, message: 'skills.md not found in project anchor/ folder' };
          result.allOk = false;
        }
        if (existsSync(join(anchorDir, 'background.md'))) {
          result.checks.backgroundMd = { ok: true, message: 'background.md found (better Socratic questions)' };
        } else {
          result.checks.backgroundMd = { ok: false, message: 'background.md not found (optional -- improves Socratic question grounding)' };
          // Not a hard failure -- background.md is recommended but not required
        }
      } else {
        result.checks.projectPath = { ok: false, message: `project_path does not exist: ${projPath}` };
        result.allOk = false;
      }
    } else {
      result.checks.profileYml = { ok: false, message: 'config/profile.yml exists but project_path is missing or empty' };
      result.allOk = false;
    }
  } catch (e) {
    result.checks.profileYml = { ok: false, message: `config/profile.yml parse error: ${e.message}` };
    result.allOk = false;
  }
} else {
  result.checks.profileYml = { ok: false, message: 'config/profile.yml not found -- run /anchor onboard first' };
  result.allOk = false;
}

// Check 2: modes/_profile.md
if (existsSync(join(root, 'modes', '_profile.md'))) {
  result.checks.profileMd = { ok: true, message: 'modes/_profile.md exists' };
} else {
  result.checks.profileMd = { ok: false, message: 'modes/_profile.md not found -- copy from _profile.template.md' };
  result.allOk = false;
}

// Check 3: data/curriculum.md
const curriculum = join(root, 'data', 'curriculum.md');
if (existsSync(curriculum)) {
  const content = readFileSync(curriculum, 'utf8').trim();
  if (content.length > 0) {
    result.checks.curriculum = { ok: true, message: 'data/curriculum.md exists and is non-empty' };
  } else {
    result.checks.curriculum = { ok: false, message: 'data/curriculum.md is empty -- run /anchor planner' };
    result.allOk = false;
  }
} else {
  result.checks.curriculum = { ok: false, message: 'data/curriculum.md not found -- run /anchor onboard' };
  result.allOk = false;
}

// Check 4: data/knowledge-map.md
const km = join(root, 'data', 'knowledge-map.md');
if (existsSync(km)) {
  const content = readFileSync(km, 'utf8').trim();
  if (content.length > 0) {
    result.checks.knowledgeMap = { ok: true, message: 'data/knowledge-map.md exists and is non-empty' };
  } else {
    result.checks.knowledgeMap = { ok: false, message: 'data/knowledge-map.md is empty -- run /anchor planner' };
    result.allOk = false;
  }
} else {
  result.checks.knowledgeMap = { ok: false, message: 'data/knowledge-map.md not found -- run /anchor onboard' };
  result.allOk = false;
}

// Check 5: data/sessions/ directory
if (existsSync(join(root, 'data', 'sessions'))) {
  result.checks.sessionsDir = { ok: true, message: 'data/sessions/ directory exists' };
} else {
  result.checks.sessionsDir = { ok: false, message: 'data/sessions/ directory not found' };
  result.allOk = false;
}

console.log(JSON.stringify(result, null, 2));
process.exit(result.allOk ? 0 : 1);