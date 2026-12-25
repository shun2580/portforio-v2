// Reads the page that "next build" wrote: every section is there and shows its own data.
// Run it after "npm run build". The expected texts are read from data/, so an edit of the texts does not break it.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

import { aboutData } from '../data/aboutData.ts';
import { careerData } from '../data/careerData.ts';
import { contactData } from '../data/contactData.ts';
import { heroData } from '../data/heroData.ts';
import { projectsData } from '../data/projectsData.ts';
import { skillsData } from '../data/skillsData.ts';

// Where Next.js writes the HTML of a page it renders at build time. A missing file fails the tests.
const built = new URL('../.next/server/app/index.html', import.meta.url);

function page() {
  assert.ok(existsSync(built), 'the build wrote no .next/server/app/index.html');
  return readFileSync(built, 'utf8');
}

// The characters React escapes when it writes a text into the page.
const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#x27;' };
const asWritten = (text) => text.replace(/[&<>"']/g, (character) => entities[character]);

// The markup of one section, from its opening tag to its end (the sections of this page do not nest).
function section(id) {
  const all = page().matchAll(/<section\b[^>]*?\bid="([^"]+)"[\s\S]*?<\/section>/g);
  const found = [...all].find((match) => match[1] === id);
  assert.ok(found, `the page has no section with id "${id}"`);
  return found[0];
}

function shows(id, texts) {
  const markup = section(id);
  assert.match(markup, /<h[12][ >]/, `the section "${id}" has no heading`);
  assert.ok(texts.length > 0, `no data to look for in the section "${id}"`);
  for (const text of texts) {
    assert.ok(markup.includes(asWritten(text)), `the section "${id}" does not show: ${text.slice(0, 60)}`);
  }
}

test('the build wrote the page', () => {
  assert.match(page(), /<html[ >]/);
});

test('the hero section is on the page', () => {
  shows('hero', [heroData.role, heroData.intro]);
});

test('the about section is on the page', () => {
  shows('about', [heroData.name, aboutData.lead, ...aboutData.strengths.map((s) => s.title)]);
});

test('the skills section is on the page', () => {
  shows('skills', skillsData.flatMap((c) => [c.category, ...c.skills]));
});

test('the projects section is on the page', () => {
  shows('projects', projectsData.map((p) => p.title));
});

test('the career section is on the page', () => {
  shows('career', careerData.map((c) => c.company));
});

test('the contact section is on the page', () => {
  const addresses = [contactData.github, contactData.zenn].filter((address) => address !== '');
  shows('contact', addresses);
});

test('every link to a place in the page has its target', () => {
  const html = page();
  const targets = [...html.matchAll(/href="#([^"]+)"/g)].map((match) => match[1]);
  assert.ok(targets.length > 0, 'the page has no link to a place in the page');
  for (const id of new Set(targets)) {
    assert.ok(html.includes(`id="${id}"`), `a link points to "#${id}" and nothing has that id`);
  }
});
