#!/usr/bin/env node

/**
 * session-index.mjs -- Parse session logs and emit a summary.
 *
 * Usage: node session-index.mjs [data-dir]
 *
 * Reads all session-*.md files from data/sessions/ and produces
 * a JSON summary of topics covered, tier distribution, and progress.
 *
 * Output: JSON to stdout
 */

import { readdirSync, readFileSync, existsSync } from 'fs';
import { join, resolve } from 'path';

const dataDir = process.argv[2] || resolve(import.meta.dirname, 'data');
const sessionsDir = join(dataDir, 'sessions');
const result = {
  totalSessions: 0,
  totalTopicsCovered: 0,
  totalImplementations: 0,
  tierDistribution: { '4-Strong': 0, '3-Familiar': 0, '2-Exposed': 0, '1-Untouched': 0 },
  topics: [],
  sessions: []
};

if (!existsSync(sessionsDir)) {
  console.log(JSON.stringify(result, null, 2));
  process.exit(0);
}

const files = readdirSync(sessionsDir)
  .filter(f => f.match(/^session-\d+\.md$/))
  .sort();

result.totalSessions = files.length;

for (const file of files) {
  const content = readFileSync(join(sessionsDir, file), 'utf8');
  const sessionNum = file.match(/session-(\d+)\.md/)?.[1] || '?';
  const session = { number: sessionNum, topics: [], implementations: [] };

  // Parse topic entries
  const topicBlocks = content.split(/### Topic:/).slice(1);
  for (const block of topicBlocks) {
    const topic = {};
    const nameMatch = block.match(/^(.+?)(?:\n|$)/);
    topic.name = nameMatch ? nameMatch[1].trim() : 'unknown';

    const qualityMatch = block.match(/Answer quality:\s*(Strong|Familiar|Weak|IDK)/i);
    topic.answerQuality = qualityMatch ? qualityMatch[1] : null;

    const tierBefore = block.match(/Tier before:\s*(\d)/);
    const tierAfter = block.match(/Tier after:\s*(\d)/);
    topic.tierBefore = tierBefore ? parseInt(tierBefore[1]) : null;
    topic.tierAfter = tierAfter ? parseInt(tierAfter[1]) : null;

    const flaggedMatch = block.match(/Flagged for revisit:\s*(yes|no)/i);
    topic.flaggedForRevisit = flaggedMatch ? flaggedMatch[1].toLowerCase() === 'yes' : false;

    session.topics.push(topic);
    result.totalTopicsCovered++;
  }

  // Parse implementation entries
  const implBlocks = content.split(/### Implementation:/).slice(1);
  for (const block of implBlocks) {
    const impl = {};
    const nameMatch = block.match(/^(.+?)(?:\n|$)/);
    impl.component = nameMatch ? nameMatch[1].trim() : 'unknown';

    const filesMatch = block.match(/Files created:\s*(.+)/);
    impl.filesCreated = filesMatch ? filesMatch[1].trim() : '';

    const conceptMatch = block.match(/Key concept addressed:\s*(.+)/);
    impl.concept = conceptMatch ? conceptMatch[1].trim() : '';

    session.implementations.push(impl);
    result.totalImplementations++;
  }

  result.sessions.push(session);
}

// Read knowledge-map.md for current tier distribution
const kmPath = join(dataDir, 'knowledge-map.md');
if (existsSync(kmPath)) {
  const kmContent = readFileSync(kmPath, 'utf8');
  const rows = kmContent.split('\n').filter(line => line.startsWith('|') && !line.includes('---') && !line.includes('Concept'));
  for (const row of rows) {
    const cells = row.split('|').map(c => c.trim()).filter(Boolean);
    if (cells.length >= 2) {
      const tier = parseInt(cells[1]);
      if (tier === 4) result.tierDistribution['4-Strong']++;
      else if (tier === 3) result.tierDistribution['3-Familiar']++;
      else if (tier === 2) result.tierDistribution['2-Exposed']++;
      else if (tier === 1) result.tierDistribution['1-Untouched']++;
    }
  }
}

// Flatten all topics for easy access
for (const session of result.sessions) {
  for (const topic of session.topics) {
    result.topics.push({
      session: session.number,
      ...topic
    });
  }
}

console.log(JSON.stringify(result, null, 2));