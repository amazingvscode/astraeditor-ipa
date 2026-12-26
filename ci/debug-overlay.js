// AstraEditor iOS diagnostic overlay v5
// 1) 屏幕底部面板打印 2) 所有事件同时 POST 到局域网日志服务
//    http://192.168.0.106:8787/log  (电脑上 debug-server/server.js)
const REMOTE_URL = 'http://192.168.0.106:8787/log';
const PING_URL = 'http://192.168.0.106:8787/ping';
const BOOT_AT = Date.now();

const box = document.createElement('pre');
box.id = '__dbg';
box.style.cssText = [
    'position:fixed', 'left:0', 'bottom:0', 'right:0', 'max-height:52%',
    'overflow:auto', 'z-index:2147483647', 'margin:0', 'padding:6px',
    'background:rgba(0,0,0,0.86)', 'color:#00ff66',
    'font:11px/1.35 ui-monospace,Menlo,monospace',
    'white-space:pre-wrap', 'pointer-events:none'
].join(';');

const queue = [];

function push(tag, msg) {
    let text;
    try { text = (typeof msg === 'string') ? msg : String(msg); } catch (e) { text = '[unstringable]'; }
    try {
        box.textContent += '[' + tag + '] ' + text + '\n';
        if (box.textContent.length > 20000) box.textContent = box.textContent.slice(-8000);
        if (!box.isConnected) {
            const host = document.body || document.documentElement;
            if (host) host.appendChild(box);
        }
    } catch (e) { /* never break the app */ }
    try {
        queue.push({ tag: tag, msg: text.slice(0, 800) });
        if (queue.length > 150) queue.splice(0, queue.length - 150);
    } catch (e) { /* ignore */ }
}
window.__dbg = push;

// ---- 网络回传 ----
function flush() {
    if (!queue.length) return;
    const batch = queue.splice(0, 40);
    const payload = JSON.stringify(batch);
    try {
        if (navigator.sendBeacon) {
            const blob = new Blob([payload], { type: 'text/plain;charset=UTF-8' });
            if (navigator.sendBeacon(REMOTE_URL, blob)) return;
        }
    } catch (e) { /* fall through to fetch */ }
    try {
        fetch(REMOTE_URL, {
            method: 'POST', body: payload, mode: 'no-cors', keepalive: true
        }).catch(function () {});
    } catch (e) { /* ignore */ }
}
setInterval(flush, 400);
window.addEventListener('pagehide', flush);
window.addEventListener('beforeunload', flush);

// ---- 异常 ----
window.addEventListener('error', function (e) {
    if (e && e.target && e.target !== window && e.target.tagName) {
        push('RES', e.target.tagName + ' ' + (e.target.src || e.target.href || ''));
        return;
    }
    push('ERR', (e && e.message) + ' @ ' + (e && e.filename) + ':' + (e && e.lineno) + ':' + (e && e.colno));
}, true);

window.addEventListener('unhandledrejection', function (e) {
    const r = e && e.reason;
    push('REJ', (r && (r.stack || r.message)) || String(r));
});

const nativeError = console.error.bind(console);
console.error = function () {
    try {
        const parts = Array.prototype.map.call(arguments, function (x) { return (x && x.stack) || String(x); });
        push('CE', parts.join(' '));
    } catch (e) { /* ignore */ }
    nativeError.apply(null, arguments);
};

const nativeWarn = console.warn.bind(console);
console.warn = function () {
    try { push('CW', Array.prototype.map.call(arguments, String).join(' ')); } catch (e) {}
    nativeWarn.apply(null, arguments);
};

let logCount = 0;
const nativeLog = console.log.bind(console);
console.log = function () {
    if (logCount < 400) {
        logCount++;
        try { push('LOG', Array.prototype.map.call(arguments, String).join(' ')); } catch (e) {}
    }
    nativeLog.apply(null, arguments);
};

// ---- 环境 ----
push('BOOT', 'origin=' + location.origin + ' proto=' + location.protocol + ' path=' + location.pathname);
push('UA', navigator.userAgent.slice(0, 90));

// 直达电脑的连通性体检
try {
    fetch(PING_URL, { mode: 'cors', cache: 'no-store' }).then(function (r) {
        return r.text().then(function (t) { push('NET', 'ping ' + r.status + ' ' + t); });
    }).catch(function (e) { push('NET', 'ping FAIL ' + ((e && e.message) || e)); });
} catch (e) { push('NET', 'ping throw ' + e.message); }

try {
    localStorage.setItem('__dbg_probe', '1');
    localStorage.removeItem('__dbg_probe');
    push('LS', 'ok');
} catch (e) { push('LS', 'FAIL ' + e.name + ': ' + e.message); }

try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    push('GL', gl ? 'webgl ok' : 'webgl NULL');
} catch (e) { push('GL', 'FAIL ' + e.name); }

try { push('IDB', window.indexedDB ? 'present' : 'missing'); } catch (e) { push('IDB', 'FAIL'); }

push('SC', 'secureContext=' + window.isSecureContext + ' baseURI=' + document.baseURI);

// ---- 网络请求 ----
if (window.fetch) {
    const nativeFetch = window.fetch;
    window.fetch = function (input, init) {
        const url = (typeof input === 'string') ? input : (input && input.url) || String(input);
        const started = Date.now();
        push('FETCH', '> ' + url.slice(0, 110));
        return nativeFetch.apply(this, arguments).then(function (res) {
            push('FETCH', '< ' + res.status + ' ' + (Date.now() - started) + 'ms ' + url.slice(0, 80));
            return res;
        }, function (err) {
            push('FETCH', 'X ' + ((err && err.message) || err) + ' ' + url.slice(0, 80));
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
        this.__dbgUrl = String(url).slice(0, 110);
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

// ---- 点击追踪（定位卡在哪一步） ----
if (document.addEventListener) {
    document.addEventListener('click', function (e) {
        try {
            const t = e.target || {};
            const label = (t.getAttribute && (t.getAttribute('aria-label') || t.getAttribute('title'))) || '';
            const cls = (typeof t.className === 'string') ? t.className : '';
            const text = (t.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 40);
            push('CLICK', (t.tagName || '?') + ' cls=' + cls.slice(0, 60) + ' label=' + label + ' text=' + text);
        } catch (err) { /* ignore */ }
    }, true);
}

// ---- 界面当前文字 ----
let lastText = '';
setInterval(function () {
    try {
        box.style.display = 'none';
        const text = (document.body ? document.body.innerText : '').replace(/\s+/g, ' ').trim();
        box.style.display = '';
        const head = text.slice(0, 180);
        if (head && head !== lastText) {
            lastText = head;
            push('UI', head);
        }
    } catch (e) { /* ignore */ }
}, 2000);

// ---- 心跳：证明 App 还活着、网络还通 ----
setInterval(function () {
    const secs = Math.round((Date.now() - BOOT_AT) / 1000);
    push('HB', 't=' + secs + 's href=' + location.href.slice(0, 60) + ' ui=' + lastText.slice(0, 80));
}, 5000);

// ---- 加载失败资源 ----
setTimeout(function () {
    try {
        const bad = performance.getEntriesByType('resource')
            .filter(function (r) { return r.transferSize === 0 && r.decodedBodySize === 0; })
            .slice(0, 8)
            .map(function (r) { return r.name.split('/').pop(); });
        if (bad.length) push('RES?', bad.join(', '));
    } catch (e) { /* ignore */ }
}, 6000);
