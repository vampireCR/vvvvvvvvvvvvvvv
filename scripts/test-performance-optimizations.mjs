import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const cloud = await readFile(new URL('../cloud.js', import.meta.url), 'utf8');
const virtual = await readFile(new URL('../applebook-virtual-integration.js', import.meta.url), 'utf8');

assert.match(html, /function messagesByPeer\(userId\)/,
  'direct-message history must be grouped and cached by peer');
assert.match(html, /userLookupMap=new Map\(\)/,
  'profile lookup must use a UUID map rather than repeated array scans');
assert.match(html, /peerMessages\.get\(to\)/,
  'chat rendering must reuse the per-peer message index');
assert.doesNotMatch(html, /var l=all\.filter\(function\(m\)\{return m\.from===to\|\|m\.to===to\}\)\.sort/,
  'chat rendering must not filter and sort the full message array on every open');
assert.match(cloud, /const HISTORY_PAGE_SIZE = 50/,
  'older chat history must load in bounded cursor pages');
assert.match(cloud, /\.lt\('created_at', cursor\)/,
  'older history must use a timestamp cursor rather than OFFSET');
assert.match(cloud, /const signingInFlight = new Map\(\)/,
  'simultaneous signed URL requests for one path must be deduplicated');
assert.match(cloud, /if \(channel && listeningFor === authUser\.id\) return/,
  'Realtime listeners must not be duplicated for the same authenticated user');
assert.match(virtual, /new window\.ABVirtualList/,
  'virtualized views must remain wired into the app');
console.log('Performance regression checks passed: profile lookup, per-chat history index, cursor pagination, signed URL dedupe and Realtime lifecycle.');
