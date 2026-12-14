// cardCompareBuildData.js
// Reads every card entry file in cardCompareEntries/ and assembles them
// into js/cardCompareGeneratedData.js. Run this after editing any file in
// cardCompareEntries/ — nothing picks up your edit until you do.
//
//   node cardCompareBuildData.js
//
// Mirrors the existing masterBrands.xlsx -> parse-brands.js -> data.js
// pattern already used elsewhere in this repo: many small hand-edited
// source files in, one generated file out, generated file is what
// actually ships.

import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ENTRIES_DIR = './cardCompareEntries';
const OUT_FILE = './js/cardCompareGeneratedData.js';

const files = fs.readdirSync(ENTRIES_DIR).filter(f => f.endsWith('.js')).sort();

const cardProfiles = [];
const exclusions = [];
const offers = [];

const seenIds = new Set();
const seenSlugs = new Set();
for (const file of files) {
  const mod = await import(pathToFileURL(path.resolve(ENTRIES_DIR, file)).href);
  if (!mod.cardProfile) {
    console.warn(`WARNING: ${file} has no cardProfile export \u2014 skipped.`);
    continue;
  }
  if (!mod.cardProfile.id || !mod.cardProfile.name) {
    throw new Error(`Invalid cardProfile in ${file}: missing id or name.`);
  }
  if (seenIds.has(mod.cardProfile.id)) {
    throw new Error(`Duplicate cardProfile id "${mod.cardProfile.id}" in ${file}.`);
  }
  if (mod.cardProfile.slug) {
    if (seenSlugs.has(mod.cardProfile.slug)) {
      throw new Error(`Duplicate cardProfile slug "${mod.cardProfile.slug}" in ${file}.`);
    }
    seenSlugs.add(mod.cardProfile.slug);
  }
  if (mod.cardProfile.card_type != null && !['credit', 'debit'].includes(mod.cardProfile.card_type)) {
    throw new Error(`Invalid card_type "${mod.cardProfile.card_type}" in ${file}.`);
  }
  if (mod.cardProfile.forex_markup_percent != null && typeof mod.cardProfile.forex_markup_percent !== 'number') {
    throw new Error(`Invalid forex_markup_percent in ${file}: must be number or null.`);
  }
  if (mod.cardProfile.annual_fee != null && typeof mod.cardProfile.annual_fee !== 'number') {
    throw new Error(`Invalid annual_fee in ${file}: must be number or null.`);
  }
  seenIds.add(mod.cardProfile.id);
  cardProfiles.push(mod.cardProfile);
  if (mod.exclusions) {
    for (const ex of mod.exclusions) {
      if (ex.card_id !== mod.cardProfile.id) {
        throw new Error(`Exclusion card_id "${ex.card_id}" does not match "${mod.cardProfile.id}" in ${file}.`);
      }
    }
    exclusions.push(...mod.exclusions);
  }
  if (mod.offers) {
    for (const off of mod.offers) {
      if (off.card_id !== mod.cardProfile.id) {
        throw new Error(`Offer card_id "${off.card_id}" does not match "${mod.cardProfile.id}" in ${file}.`);
      }
    }
    offers.push(...mod.offers);
  }
}

const banner = `// js/cardCompareGeneratedData.js
// GENERATED FILE \u2014 do not hand-edit.
// Source of truth is cardCompareEntries/*.js (one file per card).
// Regenerate with: node cardCompareBuildData.js
// Generated: ${new Date().toISOString()}
`;

const content = `${banner}
export const cardProfiles = ${JSON.stringify(cardProfiles, null, 2)};

export const exclusions = ${JSON.stringify(exclusions, null, 2)};

export const offers = ${JSON.stringify(offers, null, 2)};
`;

fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
fs.writeFileSync(OUT_FILE, content);
console.log(`Wrote ${OUT_FILE}`);
console.log(`  ${cardProfiles.length} cards, ${exclusions.length} exclusion rows, ${offers.length} offer rows`);
