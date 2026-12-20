const { contextBridge } = require('electron');

const backendArg = (process.argv || []).find(arg => arg.startsWith('--edupack-backend-url='));
const backendUrl = backendArg ? backendArg.substring('--edupack-backend-url='.length) : null;

contextBridge.exposeInMainWorld('edupackDesktop', {
    isElectron: true,
    platform: process.platform,
    backendUrl,
    versions: {
        electron: process.versions.electron,
        chrome: process.versions.chrome,
        node: process.versions.node
    }
});
