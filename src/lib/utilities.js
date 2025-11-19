// Simple debounce for FR02 real-time update (≤300ms)
export function debounce(fn, delay = 250) {
    let t;
    return (...args) => {
        clearTimeout(t);
        t = setTimeout(() => fn(...args), delay);
    };
}

// Generate timestamped filenames for PNG/SVG downloads
export function makeFilename(ext = 'png') {
    const ts = new Date().toISOString().replace(/[:.]/g, '-');
    return `qr-${ts}.${ext}`;
}
