#!/usr/bin/env node
/**
 * Validates all mock JSON under mock/ and optional manifest file references.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const mockRoot = path.join(root, "mock");

let errors = 0;
let fileCount = 0;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || entry.name === "node_modules") {
      continue;
    }
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
      continue;
    }
    if (!entry.name.endsWith(".json")) {
      continue;
    }
    fileCount += 1;
    try {
      JSON.parse(fs.readFileSync(full, "utf8"));
    } catch (e) {
      errors += 1;
      console.error(`Invalid JSON: ${path.relative(root, full)} — ${e.message}`);
    }
  }
}

function findManifestDirs(dir, relative = "") {
  const dirs = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name.startsWith(".")) continue;
    const rel = relative ? `${relative}/${entry.name}` : entry.name;
    const manifestPath = path.join(dir, entry.name, "manifest.json");
    if (fs.existsSync(manifestPath)) {
      dirs.push(rel);
    }
    dirs.push(...findManifestDirs(path.join(dir, entry.name), rel));
  }
  return dirs;
}

function validateManifests() {
  for (const dataset of findManifestDirs(mockRoot)) {
    const manifestPath = path.join(mockRoot, dataset, "manifest.json");
    let manifest;
    try {
      manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
    } catch {
      continue;
    }
    for (const file of manifest.files ?? []) {
      const rel = file.path;
      const target = path.join(mockRoot, dataset, rel);
      if (!fs.existsSync(target)) {
        errors += 1;
        console.error(`Manifest reference missing: ${dataset}/${rel}`);
      }
    }
  }
}

function readRecordIds(dataset, resource) {
  const filePath = path.join(mockRoot, dataset, `${resource}.json`);
  if (!fs.existsSync(filePath)) {
    return null;
  }
  let doc;
  try {
    doc = JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch {
    return null;
  }
  for (const value of Object.values(doc)) {
    if (Array.isArray(value)) {
      return new Set(
        value
          .filter((row) => row && typeof row === "object" && "id" in row)
          .map((row) => String(row.id)),
      );
    }
  }
  return null;
}

function validateCrossLinks() {
  const linksPath = path.join(mockRoot, "cross-links.json");
  if (!fs.existsSync(linksPath)) {
    return;
  }
  let doc;
  try {
    doc = JSON.parse(fs.readFileSync(linksPath, "utf8"));
  } catch (e) {
    errors += 1;
    console.error(`Invalid cross-links.json: ${e.message}`);
    return;
  }
  for (const link of doc.links ?? []) {
    for (const side of ["from", "to"]) {
      const ref = link[side];
      if (!ref?.dataset || !ref?.resource) continue;
      const ids = readRecordIds(ref.dataset, ref.resource);
      if (ids === null) {
        errors += 1;
        console.error(`Cross-link ${link.id}: missing ${ref.dataset}/${ref.resource}.json`);
      } else if (ref.recordId && !ids.has(ref.recordId)) {
        errors += 1;
        console.error(`Cross-link ${link.id}: record ${ref.recordId} not in ${ref.dataset}/${ref.resource}`);
      }
    }
  }
}

if (!fs.existsSync(mockRoot)) {
  console.error("mock/ directory not found");
  process.exit(1);
}

walk(mockRoot);
validateManifests();
validateCrossLinks();

if (errors > 0) {
  console.error(`validate-mocks failed: ${errors} error(s) in ${fileCount} JSON files`);
  process.exit(1);
}

console.log(`validate-mocks ok (${fileCount} JSON files)`);