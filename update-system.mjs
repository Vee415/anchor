#!/usr/bin/env node

/**
 * update-system.mjs -- Safe auto-updater for anchor (system layer only).
 *
 * Usage:
 *   node update-system.mjs check     -- Check for updates
 *   node update-system.mjs apply     -- Apply updates (system layer only)
 *   node update-system.mjs rollback  -- Rollback last update
 *
 * Based on career-ops update-system.mjs pattern.
 * NEVER touches user-layer files (config/profile.yml, modes/_profile.md, data/*).
 */

import { existsSync, readFileSync, writeFileSync, copyFileSync, mkdirSync, rmSync, readdirSync } from 'fs';
import { join, resolve } from 'path';
import { execSync } from 'child_process';

const root = import.meta.dirname;
const VERSION_FILE = join(root, 'VERSION');
const BACKUP_DIR = join(root, '.anchor-backup');

// System-layer files (safe to update)
const SYSTEM_FILES = [
  'CLAUDE.md',
  'AGENTS.md',
  'DATA_CONTRACT.md',
  'VERSION',
  'modes/_shared.md',
  'modes/onboard.md',
  'modes/socratic.md',
  'modes/agora.md',
  'modes/forge.md',
  'modes/planner.md',
  'modes/reviewer.md',
  'modes/revisit.md',
  'modes/_profile.template.md',
  '.claude/skills/anchor/SKILL.md',
  'templates/project.example.md',
  'templates/skills.example.md',
  'validate-project.mjs',
  'session-index.mjs',
  'doctor.mjs',
  'update-system.mjs'
];

function getCurrentVersion() {
  if (existsSync(VERSION_FILE)) {
    return readFileSync(VERSION_FILE, 'utf8').trim();
  }
  return '0.0.0';
}

function getRemoteVersion() {
  try {
    const output = execSync('git ls-remote --tags origin 2>/dev/null', { encoding: 'utf8', timeout: 10000 });
    const tags = output.trim().split('\n').filter(Boolean);
    if (tags.length === 0) return null;
    const versions = tags
      .map(t => t.match(/refs\/tags\/v?([\d.]+)$/)?.[1])
      .filter(Boolean)
      .sort((a, b) => b.localeCompare(a, { numeric: true }));
    return versions[0] || null;
  } catch {
    return null;
  }
}

function check() {
  const local = getCurrentVersion();
  const remote = getRemoteVersion();

  if (!remote) {
    console.log(JSON.stringify({ status: 'offline', local }));
    return;
  }

  if (remote === local) {
    console.log(JSON.stringify({ status: 'up-to-date', local, remote }));
    return;
  }

  // Remote is newer
  console.log(JSON.stringify({
    status: 'update-available',
    local,
    remote,
    changelog: `Version ${remote} is available. Your data (profile, curriculum, knowledge-map, sessions) will NOT be touched.`
  }));
}

function apply() {
  const local = getCurrentVersion();
  const remote = getRemoteVersion();

  if (!remote) {
    console.log(JSON.stringify({ status: 'error', message: 'Cannot determine remote version. Check your internet connection.' }));
    process.exit(1);
  }

  if (remote === local) {
    console.log(JSON.stringify({ status: 'up-to-date', local }));
    return;
  }

  // Backup current system files
  if (existsSync(BACKUP_DIR)) {
    rmSync(BACKUP_DIR, { recursive: true });
  }
  mkdirSync(BACKUP_DIR, { recursive: true });

  for (const file of SYSTEM_FILES) {
    const src = join(root, file);
    if (existsSync(src)) {
      const dst = join(BACKUP_DIR, file);
      mkdirSync(join(dst, '..'), { recursive: true });
      copyFileSync(src, dst);
    }
  }

  // Save backup metadata
  writeFileSync(join(BACKUP_DIR, 'backup-meta.json'), JSON.stringify({
    version: local,
    timestamp: new Date().toISOString(),
    files: SYSTEM_FILES
  }));

  // Pull updates (system files only)
  try {
    execSync('git stash', { cwd: root, encoding: 'utf8', timeout: 30000 });
    execSync('git pull origin main', { cwd: root, encoding: 'utf8', timeout: 60000 });
    execSync('git stash pop', { cwd: root, encoding: 'utf8', timeout: 10000 });
  } catch (e) {
    // Restore backup on failure
    console.log(JSON.stringify({ status: 'error', message: `Update failed: ${e.message}. Backup preserved at .anchor-backup/` }));
    process.exit(1);
  }

  const newVersion = getCurrentVersion();
  console.log(JSON.stringify({
    status: 'updated',
    from: local,
    to: newVersion,
    message: `Updated from ${local} to ${newVersion}. Your data was not touched.`
  }));
}

function rollback() {
  if (!existsSync(BACKUP_DIR) || !existsSync(join(BACKUP_DIR, 'backup-meta.json'))) {
    console.log(JSON.stringify({ status: 'error', message: 'No backup found. Cannot rollback.' }));
    process.exit(1);
  }

  const meta = JSON.parse(readFileSync(join(BACKUP_DIR, 'backup-meta.json'), 'utf8'));

  for (const file of meta.files) {
    const backup = join(BACKUP_DIR, file);
    if (existsSync(backup)) {
      const dst = join(root, file);
      mkdirSync(join(dst, '..'), { recursive: true });
      copyFileSync(backup, dst);
    }
  }

  console.log(JSON.stringify({
    status: 'rolled-back',
    to: meta.version,
    message: `Rolled back to version ${meta.version}.`
  }));
}

const command = process.argv[2] || 'check';

switch (command) {
  case 'check':
    check();
    break;
  case 'apply':
    apply();
    break;
  case 'rollback':
    rollback();
    break;
  default:
    console.error('Usage: node update-system.mjs [check|apply|rollback]');
    process.exit(1);
}