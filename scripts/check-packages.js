#!/usr/bin/env node
/* eslint-disable no-console */

/**
 * Verifica che i pacchetti si possano importare così come vengono pubblicati su npm (#648).
 *
 * Impacchetta ogni pacchetto pubblico, li installa in una cartella vuota fuori dal monorepo
 * e compila uno per uno tutti gli export. I test girano sui sorgenti e non vedono questi errori.
 */

import { execFile } from 'child_process';
import { mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'fs';
import { tmpdir } from 'os';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import { promisify } from 'util';
// eslint-disable-next-line import/no-extraneous-dependencies
import { build } from 'esbuild';

const run = promisify(execFile);
const rootDir = join(dirname(fileURLToPath(import.meta.url)), '..');
const readJson = (path) => JSON.parse(readFileSync(path, 'utf-8'));

const PACK_CONCURRENCY = 4;

/** I file a cui punta un export, anche quando è diviso per condizioni (types, default...) */
const getTargets = (value) => (typeof value === 'string' ? [value] : Object.values(value ?? {}).flatMap(getTargets));

async function pack(dir, destination) {
  const { stdout } = await run('pnpm', ['pack', '--json', '--pack-destination', destination], { cwd: dir });
  const { filename, files } = JSON.parse(stdout.slice(stdout.indexOf('{')));
  return { ...readJson(join(dir, 'package.json')), tarball: filename, files: files.map(({ path }) => path) };
}

async function packAll(destination) {
  const queue = readdirSync(join(rootDir, 'packages'))
    .map((name) => join(rootDir, 'packages', name))
    .filter((dir) => !readJson(join(dir, 'package.json')).private);
  const packages = [];
  const worker = async () => {
    while (queue.length > 0) {
      // eslint-disable-next-line no-await-in-loop
      packages.push(await pack(queue.shift(), destination));
    }
  };
  await Promise.all(Array.from({ length: PACK_CONCURRENCY }, worker));
  return packages.sort((a, b) => a.name.localeCompare(b.name));
}

async function install(packages, consumerDir) {
  const tarballs = Object.fromEntries(packages.map(({ name, tarball }) => [name, `file:${tarball}`]));
  writeFileSync(
    join(consumerDir, 'package.json'),
    JSON.stringify({
      private: true,
      packageManager: readJson(join(rootDir, 'package.json')).packageManager,
      dependencies: tarballs,
      // anche le dipendenze tra i pacchetti devono usare quelli appena creati, non quelli su npm
      pnpm: { overrides: tarballs },
    }),
  );
  // Senza hoisting e con lo store fuori da node_modules, ogni pacchetto vede solo le dipendenze che dichiara
  writeFileSync(join(consumerDir, '.npmrc'), 'hoist=false\nvirtual-store-dir=../store\n');
  await run('pnpm', ['install', '--ignore-scripts', '--prefer-offline'], { cwd: consumerDir });
}

async function checkExport({ name, files }, key, value, consumerDir) {
  const targets = getTargets(value);
  const isPublished = (target) => {
    const [prefix, suffix] = target.replace(/^\.\//, '').split('*');
    return files.some((file) =>
      suffix === undefined ? file === prefix : file.startsWith(prefix) && file.endsWith(suffix),
    );
  };
  const missing = targets.filter((target) => !isPublished(target));
  if (missing.length > 0) return [`file non pubblicato: ${missing.join(', ')}`];
  if (key.includes('*') || !targets.some((target) => target.endsWith('.js'))) return [];

  try {
    await build({
      stdin: { contents: `export * from '${name}${key.slice(1)}';`, resolveDir: consumerDir },
      bundle: true,
      write: false,
      format: 'esm',
      logLevel: 'silent',
    });
    return [];
  } catch (error) {
    return error.errors?.map(({ text }) => text) ?? [error.message];
  }
}

async function main() {
  const tempDir = mkdtempSync(join(tmpdir(), 'check-packages-'));
  try {
    const consumerDir = join(tempDir, 'consumer');
    mkdirSync(consumerDir);

    console.log('📦 Creazione dei pacchetti...');
    const packages = await packAll(tempDir);
    console.log(`📥 Installazione di ${packages.length} pacchetti in una cartella vuota...`);
    await install(packages, consumerDir);

    console.log('🔍 Verifica degli export...\n');
    const checks = packages.flatMap((pkg) =>
      Object.entries(pkg.exports ?? {}).map(async ([key, value]) => ({
        id: `${pkg.name}${key.slice(1)}`,
        errors: await checkExport(pkg, key, value, consumerDir),
      })),
    );
    const results = await Promise.all(checks);
    const failed = results.filter(({ errors }) => errors.length > 0);

    failed.forEach(({ id, errors }) => console.error(`❌ ${id}\n${errors.map((text) => `   ${text}`).join('\n')}`));
    if (failed.length > 0) {
      console.error(`\n${failed.length} export su ${results.length} non si possono importare.`);
      process.exitCode = 1;
    } else {
      console.log(`✅ Tutti i ${results.length} export di ${packages.length} pacchetti si possono importare.`);
    }
  } finally {
    rmSync(tempDir, { recursive: true, force: true });
  }
}

main().catch((error) => {
  console.error('❌ Verifica interrotta:', error.stdout || error.stderr || error);
  process.exitCode = 1;
});
