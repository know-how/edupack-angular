declare global {
    interface Window {
        __EDUPACK_API_URL__?: string;
        edupackDesktop?: {
            isElectron?: boolean;
            platform?: string;
            backendUrl?: string | null;
        };
    }
}

const fallbackApiUrl = 'http://127.0.0.1:8181';

// Runtime backend resolution: the Electron shell injects the configured
// centralised/terminal backend URL before the Angular bundle boots, otherwise
// fall back to the local backend.
const runtimeApiUrl = typeof window !== 'undefined'
    ? (window.__EDUPACK_API_URL__ || window.edupackDesktop?.backendUrl || fallbackApiUrl)
    : fallbackApiUrl;

export const environment = {
    appTitle: 'Edupack',
    apiUrl: runtimeApiUrl,
    publicUrl: 'https://127.0.0.1:8000'
};
