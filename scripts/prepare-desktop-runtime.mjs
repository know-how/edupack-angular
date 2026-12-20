import { chmodSync, cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const here = dirname(fileURLToPath(import.meta.url));
const angularRoot = resolve(here, '..');
const workspaceRoot = resolve(angularRoot, '..');
const stage = join(angularRoot, 'desktop-runtime', 'current');
const backendJar = process.env.EDUPACK_BACKEND_JAR
  || join(workspaceRoot, 'edupack-backend', 'app', 'target', 'edupack.jar');

const platform = process.platform === 'win32' ? 'win-x64'
  : process.platform === 'linux' ? 'linux-x64'
    : process.platform === 'darwin' ? 'mac-x64' : `${process.platform}-${process.arch}`;

function fail(message) {
  console.error(`\n[desktop-runtime] ${message}\n`);
  process.exit(1);
}

function copyDir(source, target, label) {
  if (!existsSync(source)) fail(`Missing ${label}: ${source}`);
  cpSync(source, target, { recursive: true, force: true });
}

function findJavaHome() {
  if (process.env.JAVA_HOME && existsSync(process.env.JAVA_HOME)) return process.env.JAVA_HOME;
  if (process.platform === 'win32') {
    for (const candidate of [
      'C:\\Program Files\\Java\\jdk-21.0.10',
      'C:\\Program Files\\Java\\jdk-21',
      'C:\\Program Files\\Java\\latest'
    ]) {
      if (existsSync(join(candidate, 'bin', 'jlink.exe'))) return candidate;
    }
  }
  for (const candidate of ['/usr/lib/jvm/java-21-openjdk-amd64', '/usr/lib/jvm/java-21-openjdk']) {
    if (existsSync(join(candidate, 'bin', 'jlink'))) return candidate;
  }
  fail('Set JAVA_HOME to a JDK 21 installation containing jlink.');
}

function findPostgresHome() {
  if (process.env.EDUPACK_PG_HOME && existsSync(process.env.EDUPACK_PG_HOME)) {
    return process.env.EDUPACK_PG_HOME;
  }
  if (process.platform === 'win32') {
    const candidates = [
      'C:\\Program Files\\PostgreSQL\\18',
      'C:\\Program Files\\PostgreSQL\\17',
      'C:\\Program Files\\PostgreSQL\\16'
    ];
    for (const candidate of candidates) {
      if (existsSync(join(candidate, 'bin', 'initdb.exe'))) return candidate;
    }
  }
  if (process.platform === 'linux') {
    const config = spawnSync('pg_config', ['--bindir'], { encoding: 'utf8' });
    if (config.status === 0) {
      const bin = config.stdout.trim();
      if (existsSync(join(bin, 'initdb'))) return dirname(bin);
    }
    for (const candidate of [
      '/usr/lib/postgresql/18',
      '/usr/lib/postgresql/17',
      '/usr/lib/postgresql/16',
      '/usr/lib/postgresql/15'
    ]) {
      if (existsSync(join(candidate, 'bin', 'initdb'))) return candidate;
    }
  }
  fail('Set EDUPACK_PG_HOME to a PostgreSQL installation containing bin/initdb.');
}

if (!existsSync(backendJar)) {
  fail(`Backend jar not found at ${backendJar}. Build it with mvnw -o -pl app -am package -DskipTests.`);
}
mkdirSync(join(angularRoot, 'desktop-runtime'), { recursive: true });
rmSync(stage, { recursive: true, force: true });
mkdirSync(stage, { recursive: true });

// Backend executable jar
mkdirSync(join(stage, 'backend'), { recursive: true });
cpSync(backendJar, join(stage, 'backend', 'edupack.jar'));

// Minimal Java runtime for the Spring Boot backend.
const javaHome = findJavaHome();
const jlink = process.platform === 'win32' ? join(javaHome, 'bin', 'jlink.exe') : join(javaHome, 'bin', 'jlink');
const jreDir = join(stage, 'jre');
const jlinkResult = spawnSync(jlink, [
  '--add-modules', 'ALL-MODULE-PATH',
  '--strip-debug',
  '--no-header-files',
  '--no-man-pages',
  '--compress=2',
  '--output', jreDir
], { stdio: 'inherit' });
if (jlinkResult.status !== 0) fail('jlink failed to create the bundled Java runtime.');

// Portable PostgreSQL (server binaries + share files). Data is created on first run.
const pgHome = findPostgresHome();
copyDir(join(pgHome, 'bin'), join(stage, 'postgres', 'bin'), 'PostgreSQL bin');
copyDir(join(pgHome, 'lib'), join(stage, 'postgres', 'lib'), 'PostgreSQL lib');
copyDir(join(pgHome, 'share'), join(stage, 'postgres', 'share'), 'PostgreSQL share');

if (process.platform !== 'win32') {
  for (const binDir of [join(stage, 'jre', 'bin'), join(stage, 'postgres', 'bin')]) {
    for (const entry of readdirSync(binDir)) {
      chmodSync(join(binDir, entry), 0o755);
    }
  }
}

writeFileSync(join(stage, 'runtime.json'), JSON.stringify({
  platform,
  builtAt: new Date().toISOString(),
  backend: 'backend/edupack.jar',
  java: process.platform === 'win32' ? 'jre/bin/java.exe' : 'jre/bin/java',
  postgres: 'postgres',
  dataDirectory: 'EdupackData'
}, null, 2));

console.log(`[desktop-runtime] Prepared ${platform} runtime at ${stage}`);
console.log(`[desktop-runtime] Backend: ${backendJar}`);
console.log(`[desktop-runtime] Java home: ${javaHome}`);
console.log(`[desktop-runtime] PostgreSQL home: ${pgHome}`);

