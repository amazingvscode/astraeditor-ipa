// On-screen diagnostic overlay for the iOS build.
// Prints runtime errors, origin, storage, WebGL status, network requests and
// project-state transitions onto a fixed panel at the bottom of the screen.
const box = document.createElement('pre');
box.id = '__dbg';
box.style.cssText = [
    'position:fixed', 'left:0', 'bottom:0', 'right:0', 'max-height:58%',
    'overflow:auto', 'z-index:2147483647', 'margin:0', 'padding:6px',
    'background:rgba(0,0,0,0.86)', 'color:#00ff66',
    'font:11px/1.35 ui-monospace,Menlo,monospace',
    'white-space:pre-wrap', 'pointer-events:none'
].join(';');

const push = (tag, msg) => {
    try {
        box.textContent += '[' + tag + '] ' + msg + '\n';
        if (!box.isConnected) {
            const host = document.body || document.documentElement;
            if (host) host.appendChild(box);
        }
    } catch (e) {
        // never let the overlay itself break the app
    }
};
window.__dbg = push;

window.addEventListener('error', (e) => {
    if (e && e.target && e.target !== window && e.target.tagName) {
        push('RES', e.target.tagName + ' ' + (e.target.src || e.target.href || ''));
        return;
    }
    push('ERR', (e && e.message) + ' @ ' + (e && e.filename) + ':' + (e && e.lineno) + ':' + (e && e.colno));
}, true);

window.addEventListener('unhandledrejection', (e) => {
    const r = e && e.reason;
    push('REJ', (r && (r.stack || r.message)) || String(r));
});

const nativeError = console.error.bind(console);
console.error = function () {
    try {
        const parts = Array.prototype.map.call(arguments, (x) => (x && x.stack) || String(x));
        push('CE', parts.join(' '));
    } catch (e) { /* ignore */ }
    nativeError.apply(null, arguments);
};

const nativeWarn = console.warn.bind(console);
console.warn = function () {
    try {
        const parts = Array.prototype.map.call(arguments, String);
        push('CW', parts.join(' '));
    } catch (e) { /* ignore */ }
    nativeWarn.apply(null, arguments);
};

// ---- environment ----
push('BOOT', 'origin=' + location.origin + ' proto=' + location.protocol + ' path=' + location.pathname);
push('UA', navigator.userAgent.slice(0, 70));

try {
    localStorage.setItem('__dbg_probe', '1');
    localStorage.removeItem('__dbg_probe');
    push('LS', 'ok');
} catch (e) {
    push('LS', 'FAIL ' + e.name + ': ' + e.message);
}

try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    push('GL', gl ? 'webgl ok' : 'webgl NULL');
} catch (e) {
    push('GL', 'FAIL ' + e.name);
}

try {
    push('IDB', window.indexedDB ? 'present' : 'missing');
} catch (e) {
    push('IDB', 'FAIL');
}

push('SC', 'secureContext=' + window.isSecureContext + ' baseURI=' + document.baseURI);

// ---- network ----
if (window.fetch) {
    const nativeFetch = window.fetch;
    window.fetch = function (input, init) {
        const url = (typeof input === 'string') ? input : (input && input.url) || String(input);
        const shortUrl = url.slice(0, 100);
        const started = Date.now();
        push('FETCH', '> ' + shortUrl);
        return nativeFetch.apply(this, arguments).then(function (res) {
            push('FETCH', '< ' + res.status + ' ' + (Date.now() - started) + 'ms ' + url.slice(0, 70));
            return res;
        }, function (err) {
            push('FETCH', 'X ' + ((err && err.message) || err) + ' ' + url.slice(0, 70));
            throw err;
        });
    };
}

if (window.XMLHttpRequest) {
    const XHR = window.XMLHttpRequest;
    const proto = XHR.prototype;
    const nativeOpen = proto.open;
    const nativeSend = proto.send;
    proto.open = function (method, url) {
        this.__dbgUrl = String(url).slice(0, 100);
        push('XHR', '> ' + method + ' ' + this.__dbgUrl);
        return nativeOpen.apply(this, arguments);
    };
    proto.send = function () {
        const xhr = this;
        try {
            xhr.addEventListener('loadend', function () {
                push('XHR', '< ' + xhr.status + ' ' + (xhr.__dbgUrl || ''));
            });
        } catch (e) { /* ignore */ }
        return nativeSend.apply(this, arguments);
    };
}

// ---- what the UI currently says ----
let lastText = '';
setInterval(function () {
    try {
        const wasVisible = box.style.display;
        box.style.display = 'none';
        const text = (document.body ? document.body.innerText : '').replace(/\s+/g, ' ').trim();
        box.style.display = wasVisible;
        const head = text.slice(0, 150);
        if (head && head !== lastText) {
            lastText = head;
            push('UI', head);
        }
    } catch (e) { /* ignore */ }
}, 5000);

// ---- resources that failed to load ----
setTimeout(function () {
    try {
        const bad = performance.getEntriesByType('resource')
            .filter(function (r) { return r.transferSize === 0 && r.decodedBodySize === 0; })
            .slice(0, 6)
            .map(function (r) { return r.name.split('/').pop(); });
        if (bad.length) push('RES?', bad.join(', '));
    } catch (e) { /* ignore */ }
}, 6000);
