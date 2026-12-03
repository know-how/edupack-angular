const { app, BrowserWindow, Menu, shell } = require('electron');
const http = require('http');
const fs = require('fs');
const path = require('path');

const isDev = process.argv.includes('--dev') || !app.isPackaged;
const devUrl = process.env.EDUPACK_DEV_URL || 'http://localhost:4200';
const productionRoot = path.join(__dirname, '..', 'dist', 'mlp_front', 'browser');
const productionPort = Number(process.env.EDUPACK_DESKTOP_PORT || 4200);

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
            response.writeHead(200, { 'Content-Type': MIME[extension] || 'application/octet-stream' });
            fs.createReadStream(filePath).pipe(response);
        });

        server.once('error', reject);
        server.listen(productionPort, '127.0.0.1', () => resolve(server));
    });
}

async function createWindow() {
    const window = new BrowserWindow({
        width: 1440,
        height: 900,
        minWidth: 1024,
        minHeight: 700,
        title: 'Edupack',
        backgroundColor: '#0b1220',
        autoHideMenuBar: true,
        show: false,
        webPreferences: {
            preload: path.join(__dirname, 'preload.js'),
            contextIsolation: true,
            nodeIntegration: false,
            sandbox: true
        }
    });

    Menu.setApplicationMenu(null);
    window.once('ready-to-show', () => window.show());

    if (isDev) {
        window.loadURL(devUrl);
    } else {
        if (!localServer) {
            localServer = await startLocalServer();
        }
        window.loadURL(`http://localhost:${productionPort}`);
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

app.whenReady().then(() => {
    createWindow().catch(error => {
        console.error('Unable to start Edupack desktop:', error);
        app.quit();
    });

    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) {
            createWindow().catch(error => console.error('Unable to reopen Edupack desktop:', error));
        }
    });
});

app.on('before-quit', () => {
    localServer?.close();
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
});
