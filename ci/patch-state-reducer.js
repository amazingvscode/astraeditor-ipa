// Inserts a single log line into scratch-gui's project-state reducer so every
// loading-state transition shows up on the on-screen debug overlay.
const fs = require('fs');

const file = process.argv[2];
if (!file) {
    console.error('usage: node patch-state-reducer.js <path-to-project-state.js>');
    process.exit(1);
}

let src = fs.readFileSync(file, 'utf8');

if (src.indexOf("window.__dbg('ACT'") !== -1) {
    console.log('already patched, nothing to do');
    process.exit(0);
}

const anchor = "if (typeof state === 'undefined') state = initialState;";
if (src.indexOf(anchor) === -1) {
    console.error('anchor not found in ' + file);
    process.exit(1);
}

const injected = anchor +
    "\n    if (typeof window !== 'undefined' && window.__dbg) {" +
    " window.__dbg('ACT', String(action && action.type)); }";

src = src.replace(anchor, injected);
fs.writeFileSync(file, src, 'utf8');
console.log('patched reducer: ' + file);
