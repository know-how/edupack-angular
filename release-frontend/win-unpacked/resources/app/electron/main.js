const { app, BrowserWindow, Menu, shell, dialog } = require('electron');
const http = require('http');
const https = require('https');
const fs = require('fs');
const net = require('net');
const path = require('path');
const { spawn, spawnSync } = require('child_process');

const isDev = process.argv.includes('--dev') || !app.isPackaged;
const devUrl = process.env.EDUPACK_DEV_URL || 'http://localhost:4200';

const runtimeRoot = isDev
    ? path.join(__dirname, '..', 'desktop-runtime', 'current')
    : path.join(process.resourcesPath, 'desktop-runtime');
const productionRoot = path.join(__dirname, '..', 'dist', 'mlp_front', 'browser');

const backendPort = Number(process.env.EDUPACK_BACKEND_PORT || 8181);
const databasePort = Number(process.env.EDUPACK_DB_PORT || 55432);
const portableDirectory = process.env.PORTABLE_EXECUTABLE_DIR
    || (process.env.APPIMAGE ? path.dirname(process.env.APPIMAGE) : null);
const dataRoot = process.env.EDUPACK_DATA_DIR
    || (portableDirectory ? path.join(portableDirectory, 'EdupackData') : path.join(app.getPath('userData'), 'EdupackData'));
const logsDirectory = path.join(dataRoot, 'logs');
const pgDataDirectory = path.join(dataRoot, 'postgres');

// ---------------------------------------------------------------------------
// External (terminal / centralised) backend support.
// Resolution order: CLI flag -> environment variable -> config file next to
// the executable -> automatic when no bundled runtime is present (frontend-only
// build) -> default standalone bundled backend.
// ---------------------------------------------------------------------------
function parseBackendUrl(value) {
    if (!value) {
        return null;
    }
    const raw = String(value).trim();
    if (!raw) {
        return null;
    }
    try {
        const parsed = new URL(raw.includes('://') ? raw : `http://${raw}`);
        if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
            return null;
        }
        return parsed;
    } catch (error) {
        return null;
    }
}

function normalizeBackendBase(parsed) {
    const pathname = parsed.pathname && parsed.pathname !== '/' ? parsed.pathname.replace(/\/+$/, '') : '';
    return `${parsed.protocol}//${parsed.host}${pathname}`;
}

function readBackendUrlConfigFile() {
    const candidates = [];
    if (portableDirectory) {
        candidates.push(path.join(portableDirectory, 'edupack-backend-url.txt'));
    }
    try {
        const exeDirectory = path.dirname(process.execPath);
        candidates.push(path.join(exeDirectory, 'edupack-backend-url.txt'));
        candidates.push(path.join(path.dirname(exeDirectory), 'edupack-backend-url.txt'));
    } catch (error) {
        // ignore
    }
    candidates.push(path.join(dataRoot, 'backend-url.txt'));
    for (const candidate of candidates) {
        try {
            if (!fs.existsSync(candidate) || !fs.statSync(candidate).isFile()) {
                continue;
            }
            const line = fs.readFileSync(candidate, 'utf8')
                .split(/\r?\n/)
                .map(item => item.trim())
                .find(item => item && !item.startsWith('#'));
            const parsed = parseBackendUrl(line);
            if (parsed) {
                return parsed;
            }
        } catch (error) {
            // ignore and try next candidate
        }
    }
    return null;
}

function resolveExternalBackend() {
    const urlArg = process.argv.find(arg => arg.startsWith('--backend-url='));
    if (urlArg) {
        const parsed = parseBackendUrl(urlArg.substring('--backend-url='.length));
        if (parsed) {
            return parsed;
        }
    }
    const externalFlagValues = ['1', 'true', 'yes', 'on'];
    const envFlag = String(process.env.EDUPACK_EXTERNAL_BACKEND || '').trim().toLowerCase();
    if (process.argv.includes('--external-backend') || externalFlagValues.includes(envFlag)) {
        return parseBackendUrl(process.env.EDUPACK_BACKEND_URL || 'http://127.0.0.1:8181');
    }
    if (process.env.EDUPACK_BACKEND_URL) {
        const parsed = parseBackendUrl(process.env.EDUPACK_BACKEND_URL);
        if (parsed) {
            return parsed;
        }
    }
    const fromFile = readBackendUrlConfigFile();
    if (fromFile) {
        return fromFile;
    }
    if (!isDev) {
        // All packaged executables use the shared Edupack backend started from
        // the terminal / VS Code task (dev spring-boot:run or desktop jar).
        return parseBackendUrl(process.env.EDUPACK_BACKEND_URL || 'http://127.0.0.1:8181');
    }
    return null;
}

const externalBackendUrl = resolveExternalBackend();
const externalBackendBase = externalBackendUrl ? normalizeBackendBase(externalBackendUrl) : null;

const MIME = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'text/javascript',
    '.mjs': 'text/javascript',
    '.css': 'text/css',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2',
    '.ttf': 'font/ttf',
    '.map': 'application/json'
};

let localServer = null;
let mainWindow = null;
let backendProcess = null;
let backendExited = false;
let managedPostgres = false;
let startedBackend = false;
let stopping = false;

function runtimePath(...segments) {
    return path.join(runtimeRoot, ...segments);
}

function postgresBinary(name) {
    return process.platform === 'win32'
        ? runtimePath('postgres', 'bin', `${name}.exe`)
        : runtimePath('postgres', 'bin', name);
}

function javaBinary() {
    return process.platform === 'win32'
        ? runtimePath('jre', 'bin', 'java.exe')
        : runtimePath('jre', 'bin', 'java');
}

function ensureDirectories() {
    fs.mkdirSync(logsDirectory, { recursive: true });
    fs.mkdirSync(dataRoot, { recursive: true });
    fs.mkdirSync(path.join(dataRoot, 'documents'), { recursive: true });
}

function logStream(name) {
    ensureDirectories();
    return fs.createWriteStream(path.join(logsDirectory, name), { flags: 'a' });
}

function bootLog(message) {
    try {
        ensureDirectories();
        fs.appendFileSync(path.join(logsDirectory, 'boot.log'), `${new Date().toISOString()} ${message}\n`);
    } catch (error) {
        console.error('[desktop] boot log failed:', error);
    }
}

function run(command, args, options = {}) {
    return new Promise((resolve, reject) => {
        const stream = options.logName ? logStream(options.logName) : null;
        const child = spawn(command, args, {
            cwd: options.cwd || runtimeRoot,
            env: options.env || process.env,
            windowsHide: true,
            stdio: ['ignore', 'pipe', 'pipe']
        });
        let output = '';
        child.stdout.on('data', chunk => {
            const text = chunk.toString();
            output += text;
            if (stream) stream.write(text);
        });
        child.stderr.on('data', chunk => {
            const text = chunk.toString();
            output += text;
            if (stream) stream.write(text);
        });
        child.on('error', error => {
            if (stream) stream.end();
            reject(error);
        });
        child.on('close', code => {
            if (stream) stream.end();
            if (code === 0) resolve(output);
            else reject(new Error(`${path.basename(command)} exited with code ${code}\n${output.slice(-4000)}`));
        });
    });
}

function isPortOpen(port) {
    return new Promise(resolve => {
        const socket = net.connect({ host: '127.0.0.1', port });
        const finish = open => {
            socket.destroy();
            resolve(open);
        };
        socket.setTimeout(800);
        socket.once('connect', () => finish(true));
        socket.once('timeout', () => finish(false));
        socket.once('error', () => finish(false));
    });
}

async function waitForPort(port, timeoutMs, label) {
    const deadline = Date.now() + timeoutMs;
    while (Date.now() < deadline) {
        if (await isPortOpen(port)) return;
        await new Promise(resolve => setTimeout(resolve, 1000));
    }
    throw new Error(`${label} did not start on port ${port} within ${Math.round(timeoutMs / 1000)} seconds.`);
}

function checkBackendHealth(port, timeoutMs = 2000) {
    return new Promise(resolve => {
        const request = http.get({
            host: '127.0.0.1',
            port,
            path: '/actuator/health',
            timeout: timeoutMs
        }, response => {
            let body = '';
            response.on('data', chunk => { body += chunk; });
            response.on('end', () => {
                let status = null;
                try {
                    status = JSON.parse(body).status;
                } catch {
                    status = null;
                }
                resolve(response.statusCode === 200 && status === 'UP');
            });
        });
        request.on('timeout', () => {
            request.destroy();
            resolve(false);
        });
        request.on('error', () => resolve(false));
    });
}

function checkBackendHealthUrl(baseUrl, timeoutMs = 2000) {
    return new Promise(resolve => {
        let parsed;
        try {
            parsed = new URL(baseUrl);
        } catch (error) {
            resolve(false);
            return;
        }
        const client = parsed.protocol === 'https:' ? https : http;
        const basePath = parsed.pathname && parsed.pathname !== '/'
            ? parsed.pathname.replace(/\/+$/, '') : '';
        const request = client.get({
            hostname: parsed.hostname,
            port: parsed.port || (parsed.protocol === 'https:' ? 443 : 80),
            path: `${basePath}/actuator/health`,
            timeout: timeoutMs
        }, response => {
            let body = '';
            response.on('data', chunk => { body += chunk; });
            response.on('end', () => {
                let status = null;
                try {
                    status = JSON.parse(body).status;
                } catch (error) {
                    status = null;
                }
                resolve(response.statusCode === 200 && status === 'UP');
            });
        });
        request.on('timeout', () => {
            request.destroy();
            resolve(false);
        });
        request.on('error', () => resolve(false));
    });
}

async function waitForExternalBackend(baseUrl, timeoutMs) {
    const deadline = Date.now() + timeoutMs;
    while (Date.now() < deadline) {
        if (await checkBackendHealthUrl(baseUrl)) {
            return;
        }
        await new Promise(resolve => setTimeout(resolve, 1000));
    }
    throw new Error(
        `External Edupack backend is not reachable at ${baseUrl}. ` +
        `Start the backend from a terminal (for example: java -jar edupack.jar ` +
        `--spring.profiles.active=desktop --server.port=8181) and try again.`);
}

async function waitForBackend(port, timeoutMs, label) {
    const deadline = Date.now() + timeoutMs;
    while (Date.now() < deadline) {
        if (backendExited) {
            throw new Error(`${label} exited before becoming ready. See ${path.join(logsDirectory, 'backend.log')}.`);
        }
        if (await checkBackendHealth(port)) return;
        await new Promise(resolve => setTimeout(resolve, 1000));
    }
    throw new Error(`${label} did not become ready on port ${port} within ${Math.round(timeoutMs / 1000)} seconds.`);
}

async function startDatabase() {
    bootLog(`startDatabase port=${databasePort} data=${dataRoot}`);
    if (await isPortOpen(databasePort)) {
        console.log(`[desktop] Reusing database already listening on ${databasePort}`);
        bootLog('database port already open; reusing');
        return;
    }
    if (!fs.existsSync(postgresBinary('initdb'))) {
        throw new Error(`Bundled PostgreSQL runtime not found at ${runtimePath('postgres')}.`);
    }
    if (!fs.existsSync(path.join(pgDataDirectory, 'PG_VERSION'))) {
        fs.mkdirSync(pgDataDirectory, { recursive: true });
        bootLog('running initdb');
        await run(postgresBinary('initdb'), [
            '-D', pgDataDirectory,
            '-U', 'postgres',
            '-A', 'trust',
            '--encoding=UTF8',
            '--locale=C'
        ], { logName: 'postgres-init.log' });
        bootLog('initdb complete');
    }
    bootLog('starting pg_ctl start');
    const pgStart = spawnSync(postgresBinary('pg_ctl'), [
        'start',
        '-D', pgDataDirectory,
        '-l', path.join(logsDirectory, 'postgres.log'),
        '-o', `-p ${databasePort} -h 127.0.0.1`,
        '-w'
    ], { stdio: 'ignore', windowsHide: true });
    if (pgStart.status !== 0) {
        throw new Error(`PostgreSQL failed to start (exit ${pgStart.status}). See ${path.join(logsDirectory, 'postgres.log')}.`);
    }
    managedPostgres = true;
    bootLog('pg_ctl start returned; waiting for port');
    await waitForPort(databasePort, 60000, 'PostgreSQL');
    bootLog('database port open');

    const psql = postgresBinary('psql');
    bootLog('checking edupack database');
    const result = spawnSync(psql, [
        '-h', '127.0.0.1', '-p', String(databasePort), '-U', 'postgres', '-d', 'postgres',
        '-tAc', "SELECT 1 FROM pg_database WHERE datname='edupack'"
    ], { encoding: 'utf8', windowsHide: true });
    bootLog(`psql check status=${result.status} out=${(result.stdout || '').trim()} err=${(result.stderr || '').trim()}`);
    if (result.status !== 0) {
        throw new Error(`Could not inspect PostgreSQL databases: ${result.stderr || result.stdout}`);
    }
    if (result.stdout.trim() !== '1') {
        bootLog('creating edupack database');
        await run(postgresBinary('createdb'), [
            '-h', '127.0.0.1', '-p', String(databasePort), '-U', 'postgres', 'edupack'
        ], { logName: 'postgres-createdb.log' });
        bootLog('createdb complete');
    }
    bootLog('startDatabase complete');
}

async function startBackend() {
    bootLog(`startBackend port=${backendPort}`);
    if (await isPortOpen(backendPort)) {
        if (await checkBackendHealth(backendPort)) {
            console.log(`[desktop] Reusing backend already listening on ${backendPort}`);
            bootLog('backend already running; reusing');
            return;
        }
        throw new Error(`Port ${backendPort} is already in use by another application. Close it and try again.`);
    }
    const jar = runtimePath('backend', 'edupack.jar');
    if (!fs.existsSync(javaBinary()) || !fs.existsSync(jar)) {
        throw new Error(`Bundled backend runtime not found at ${runtimeRoot}.`);
    }
    bootLog(`spawning backend java=${javaBinary()} jar=${jar}`);
    const stream = logStream('backend.log');
    backendProcess = spawn(javaBinary(), [
        '-Xms256m',
        '-Xmx1024m',
        '-jar', jar,
        '--spring.profiles.active=desktop',
        `--server.port=${backendPort}`,
        '--database-host=127.0.0.1',
        `--database-port=${databasePort}`
    ], {
        cwd: dataRoot,
        windowsHide: true,
        stdio: ['ignore', 'pipe', 'pipe'],
        env: {
            ...process.env,
            DB_USERNAME: 'postgres',
            DB_PASSWORD: '',
            JWT_SECRET: process.env.EDUPACK_JWT_SECRET || 'edupack-desktop-local-secret-change-me',
            UPLOAD_DIR: path.join(dataRoot, 'documents')
        }
    });
    startedBackend = true;
    backendExited = false;
    backendProcess.stdout.pipe(stream);
    backendProcess.stderr.pipe(stream);
    backendProcess.on('exit', code => {
        backendExited = true;
        bootLog(`backend exited code=${code}`);
        if (!stopping && code !== 0) {
            console.error(`[desktop] Backend exited with code ${code}. See ${path.join(logsDirectory, 'backend.log')}`);
        }
    });
    bootLog('waiting for backend health');
    await waitForBackend(backendPort, 420000, 'Edupack backend');
    bootLog('backend ready');
}

async function stopServices() {
    if (stopping) return;
    stopping = true;
    if (backendProcess && startedBackend) {
        try {
            backendProcess.kill();
            await new Promise(resolve => setTimeout(resolve, 2500));
        } catch (error) {
            console.error('[desktop] Could not stop backend:', error);
        }
    }
    if (managedPostgres) {
        try {
            await run(postgresBinary('pg_ctl'), [
                'stop',
                '-D', pgDataDirectory,
                '-m', 'fast',
                '-w'
            ], { logName: 'postgres-stop.log' });
        } catch (error) {
            console.error('[desktop] Could not stop PostgreSQL:', error);
        }
    }
}

function startLocalServer() {
    return new Promise((resolve, reject) => {
        const server = http.createServer((request, response) => {
            const urlPath = decodeURIComponent((request.url || '/').split('?')[0]);
            let filePath = path.resolve(productionRoot, '.' + (urlPath === '/' ? '/index.html' : urlPath));
            if (!filePath.startsWith(productionRoot)) {
                response.writeHead(403);
                response.end('Forbidden');
                return;
            }
            if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
                filePath = path.join(productionRoot, 'index.html');
            }
            const extension = path.extname(filePath).toLowerCase();
            if (externalBackendBase && extension === '.html' && path.basename(filePath).toLowerCase() === 'index.html') {
                try {
                    const configTag = `<script>window.__EDUPACK_API_URL__=${JSON.stringify(externalBackendBase)};</script>`;
                    let html = fs.readFileSync(filePath, 'utf8');
                    html = html.includes('</head>')
                        ? html.replace('</head>', `${configTag}\n</head>`)
                        : `${configTag}\n${html}`;
                    response.writeHead(200, {
                        'Content-Type': 'text/html; charset=utf-8',
                        'Cache-Control': 'no-store'
                    });
                    response.end(html);
                    return;
                } catch (error) {
                    // Fall back to streaming the file as-is.
                }
            }
            response.writeHead(200, { 'Content-Type': MIME[extension] || 'application/octet-stream' });
            fs.createReadStream(filePath).pipe(response);
        });
        server.once('error', reject);
        server.listen(0, '127.0.0.1', () => resolve(server));
    });
}

async function createWindow() {
    const windowIcon = path.join(__dirname, 'icon.png');
    const window = new BrowserWindow({
        width: 1440,
        height: 900,
        minWidth: 1024,
        minHeight: 700,
        title: 'Edupack',
        icon: fs.existsSync(windowIcon) ? windowIcon : undefined,
        backgroundColor: '#0b1220',
        autoHideMenuBar: true,
        show: false,
        webPreferences: {
            preload: path.join(__dirname, 'preload.js'),
            contextIsolation: true,
            nodeIntegration: false,
            sandbox: true,
            additionalArguments: externalBackendBase
                ? [`--edupack-backend-url=${externalBackendBase}`]
                : []
        }
    });

    Menu.setApplicationMenu(null);
    mainWindow = window;
    window.on('closed', () => {
        if (mainWindow === window) mainWindow = null;
    });
    window.once('ready-to-show', () => window.show());

    if (isDev) {
        window.loadURL(devUrl);
    } else {
        if (!localServer) {
            localServer = await startLocalServer();
        }
        const address = localServer.address();
        window.loadURL(`http://127.0.0.1:${address.port}`);
    }

    window.webContents.setWindowOpenHandler(({ url }) => {
        shell.openExternal(url);
        return { action: 'deny' };
    });

    window.webContents.on('did-fail-load', (_event, code, description, url) => {
        console.error(`Edupack failed to load ${url}: ${code} ${description}`);
    });

    return window;
}

async function bootDesktop() {
    ensureDirectories();
    if (externalBackendBase) {
        bootLog(`using external backend ${externalBackendBase}`);
        await waitForExternalBackend(externalBackendBase, 180000);
        bootLog('external backend ready');
    } else if (!isDev) {
        await startDatabase();
        await startBackend();
    }
    await createWindow();
}

const singleInstance = app.requestSingleInstanceLock();

if (!singleInstance) {
    app.quit();
} else {
    app.on('second-instance', () => {
        if (mainWindow) {
            if (mainWindow.isMinimized()) mainWindow.restore();
            mainWindow.show();
            mainWindow.focus();
        }
    });

    app.whenReady().then(() => {
        bootDesktop().catch(async error => {
            console.error('Unable to start Edupack desktop:', error);
            await stopServices();
            try {
                ensureDirectories();
                fs.writeFileSync(
                    path.join(logsDirectory, 'boot-error.log'),
                    `${new Date().toISOString()}\n${error?.stack || error}\n`
                );
            } catch (writeError) {
                console.error('Could not write boot error log:', writeError);
            }
            dialog.showErrorBox(
                'Edupack could not start',
                `${error.message || error}\n\nLogs: ${logsDirectory}`
            );
            app.quit();
        });

        app.on('activate', () => {
            if (BrowserWindow.getAllWindows().length === 0) {
                bootDesktop().catch(error => console.error('Unable to reopen Edupack desktop:', error));
            }
        });
    });

    app.on('before-quit', event => {
        if (stopping) return;
        event.preventDefault();
        stopServices().finally(() => {
            localServer?.close();
            stopping = true;
            app.quit();
        });
    });

    app.on('window-all-closed', () => {
        if (process.platform !== 'darwin') app.quit();
    });
}
