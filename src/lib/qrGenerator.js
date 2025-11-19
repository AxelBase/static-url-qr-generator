// src/lib/qrGenerator.js
// Defensive, minimal, and compatible qrGenerator implementation
// Preserves preview fidelity when exporting PNGs (colors + logo).

let currentQR = null;
let currentOptions = null;

/**
 * Generate QR into a container.
 * options: {
 *   text, size, ecLevel, fgColor, bgColor, margin, logoFile
 * }
 */
export function generate(container, options) {
    // minimal guard: ensure we have a container and options
    if (!container || typeof container.appendChild !== 'function') return;
    if (!options) options = {};

    // store a shallow copy so callers can mutate their original object without affecting us
    currentOptions = {
        text: options.text || '',
        size: options.size || 300,
        ecLevel: options.ecLevel || 'M',
        fgColor: options.fgColor || '#000000',
        bgColor: options.bgColor || '#ffffff',
        margin: (typeof options.margin === 'number') ? options.margin : 2,
        logoFile: options.logoFile || null
    };

    // Clear previous output
    container.innerHTML = '';

    const opts = {
        render: 'canvas',
        text: currentOptions.text,
        size: currentOptions.size,
        ecLevel: currentOptions.ecLevel,
        fill: currentOptions.fgColor,
        back: currentOptions.bgColor,
        quiet: currentOptions.margin,
        rounded: 0,
        crisp: true
    };

    // Create base QR using kjua
    const qr = kjua(opts);

    // If kjua returned something falsy, bail
    if (!qr) return;

    // Append first so DOM contains the element (useful for some environments)
    container.appendChild(qr);

    // Keep reference to the current QR node
    currentQR = qr;

    // Optional logo overlay for canvas outputs only
    if (currentOptions.logoFile) {
        // only attempt to draw on a canvas element
        try {
            const isCanvas = qr instanceof HTMLCanvasElement || qr.nodeName?.toLowerCase() === 'canvas';
            if (!isCanvas) return;

            const objectUrl = URL.createObjectURL(currentOptions.logoFile);
            const logo = new Image();
            logo.crossOrigin = 'anonymous';
            logo.src = objectUrl;

            logo.onload = () => {
                try {
                    const ctx = qr.getContext && qr.getContext('2d');
                    if (!ctx) return;

                    // compute logo size (20% max) but ensure it doesn't exceed canvas
                    const logoSize = Math.min(currentOptions.size * 0.2, currentOptions.size * 0.4);
                    const x = (currentOptions.size - logoSize) / 2;
                    const y = (currentOptions.size - logoSize) / 2;

                    ctx.drawImage(logo, x, y, logoSize, logoSize);
                } finally {
                    // always revoke the object URL
                    URL.revokeObjectURL(objectUrl);
                }
            };

            logo.onerror = () => {
                // ensure we revoke on error as well
                URL.revokeObjectURL(objectUrl);
            };
        } catch (e) {
            // swallow and continue; overlay is optional
            console.warn('QR logo overlay failed', e);
        }
    }
}

/** Export current QR as PNG data URL (preserves preview fidelity) */
export function exportPNG(size = 1024) {
    if (!currentOptions) return null;

    // If we have an existing preview canvas, scale that canvas to the requested size and export
    if (currentQR && (currentQR instanceof HTMLCanvasElement || currentQR.nodeName?.toLowerCase() === 'canvas')) {
        try {
            const srcCanvas = currentQR;
            // create an offscreen canvas at the requested size
            const dstCanvas = document.createElement('canvas');
            dstCanvas.width = size;
            dstCanvas.height = size;

            const dctx = dstCanvas.getContext('2d');
            if (!dctx) return null;

            // preserve pixel clarity for QR codes: disable smoothing
            dctx.imageSmoothingEnabled = false;
            dctx.webkitImageSmoothingEnabled = false;
            dctx.mozImageSmoothingEnabled = false;

            // draw a solid background if the source has transparency and background color is set
            if (currentOptions.bgColor) {
                dctx.fillStyle = currentOptions.bgColor;
                dctx.fillRect(0, 0, dstCanvas.width, dstCanvas.height);
            }

            // draw source canvas scaled to destination
            dctx.drawImage(srcCanvas, 0, 0, dstCanvas.width, dstCanvas.height);

            // return PNG data URL
            return dstCanvas.toDataURL('image/png');
        } catch (e) {
            console.warn('exportPNG (from preview) failed, falling back to fresh render', e);
            // fallback to fresh kjua render below
        }
    }

    // Fallback: create a fresh kjua canvas at requested size using the same options
    try {
        const pngQR = kjua({
            render: 'canvas',
            text: currentOptions.text,
            size: size,
            ecLevel: currentOptions.ecLevel,
            fill: currentOptions.fgColor,
            back: currentOptions.bgColor,
            quiet: currentOptions.margin,
            crisp: true
        });

        if (!pngQR) return null;
        return pngQR.toDataURL('image/png');
    } catch (e) {
        console.warn('exportPNG fallback failed', e);
        return null;
    }
}

/** Export current QR as SVG string */
export function exportSVG() {
    if (!currentOptions) return null;

    const svgQR = kjua({
        render: 'svg',
        text: currentOptions.text,
        size: currentOptions.size,
        ecLevel: currentOptions.ecLevel,
        fill: currentOptions.fgColor,
        back: currentOptions.bgColor,
        quiet: currentOptions.margin
    });

    if (!svgQR) return null;

    try {
        return new XMLSerializer().serializeToString(svgQR);
    } catch (e) {
        return null;
    }
}

/** Copy current QR canvas to clipboard */
export async function copyToClipboard() {
    if (!currentQR) return;

    try {
        // If currentQR is a canvas, convert to blob and write
        if (currentQR instanceof HTMLCanvasElement || currentQR.nodeName?.toLowerCase() === 'canvas') {
            const blob = await new Promise(resolve =>
                currentQR.toBlob(resolve, 'image/png')
            );
            if (!blob) return;
            await navigator.clipboard.write([
                new ClipboardItem({ 'image/png': blob })
            ]);
            return;
        }

        // If currentQR is an SVG element, serialize and convert to blob
        if (currentQR instanceof SVGElement || currentQR.nodeName?.toLowerCase() === 'svg') {
            const svgString = new XMLSerializer().serializeToString(currentQR);
            const blob = new Blob([svgString], { type: 'image/svg+xml' });
            await navigator.clipboard.write([
                new ClipboardItem({ 'image/svg+xml': blob })
            ]);
            return;
        }
    } catch (e) {
        console.warn('copyToClipboard failed', e);
    }
}
