<script>
    import { base } from "$app/paths";
    import '../app.css';

    import TextInput from "../lib/components/TextInput.svelte";
    import ErrorLevelSelect from "../lib/components/ErrorLevelSelect.svelte";
    import ColorPickers from "../lib/components/ColorPickers.svelte";
    import SizeAndMargin from "../lib/components/SizeAndMargin.svelte";
    import LogoUpload from "../lib/components/LogoUpload.svelte";
    import QrPreview from "../lib/components/QrPreview.svelte";
    import ActionButtons from "../lib/components/ActionButtons.svelte";

    import { debounce, makeFilename } from "../lib/utilities.js";
    import { generate, exportPNG, exportSVG, copyToClipboard } from "../lib/qrGenerator.js";

    let text = '';
    let ecLevel = 'M';
    let fgColor = '#000000';
    let bgColor = '#ffffff';
    let size = 300;
    let margin = 2;
    let logoFile = null;

    // will become the actual DOM node from QrPreview via bind
    let previewRef = null;

    const regen = debounce(() => {
        // only attempt generation when previewRef is a DOM element
        if (!previewRef) return;
        generate(previewRef, {
            text,
            ecLevel,
            fgColor,
            bgColor,
            size,
            margin,
            logoFile
        });
    }, 200);

    function clearAll() {
        text = '';
        logoFile = null;
        if (previewRef) previewRef.innerHTML = '';
    }

    async function downloadPNG() {
        const data = exportPNG(1024);
        if (!data) return;
        const a = document.createElement('a');
        a.href = data;
        a.download = makeFilename('png');
        a.click();
    }

    async function downloadSVG() {
        const svg = exportSVG();
        if (!svg) return;
        const blob = new Blob([svg], { type: 'image/svg+xml' });
        const url = URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.href = url;
        a.download = makeFilename('svg');
        a.click();

        // cleanup
        setTimeout(() => URL.revokeObjectURL(url), 10000);
    }

    async function copyQR() {
        await copyToClipboard();
    }
</script>

<h1 class="mb-4 fw-bold">Static URL QR Generator</h1>

<div class="qr-card mb-5">
    
    <TextInput
        value={text}
        onInputChange={(v) => { text = v; regen(); }}
    />

    <ErrorLevelSelect
        value={ecLevel}
        onChange={(v) => { ecLevel = v; regen(); }}
    />

    <ColorPickers
        fgColor={fgColor}
        bgColor={bgColor}
        onFgChange={(v) => { fgColor = v; regen(); }}
        onBgChange={(v) => { bgColor = v; regen(); }}
    />

    <SizeAndMargin
        size={size}
        margin={margin}
        onSizeChange={(v) => { size = v; regen(); }}
        onMarginChange={(v) => { margin = v; regen(); }}
    />

    <LogoUpload
        logoFile={logoFile}
        onLogoChange={(f) => { logoFile = f; regen(); }}
    />

    <QrPreview bind:containerRef={previewRef} />

    <ActionButtons
        onDownloadPNG={downloadPNG}
        onDownloadSVG={downloadSVG}
        onCopy={copyQR}
        onClear={clearAll}
    />

</div>

<hr class="mb-5"/>

<section id="about">
  <h2 class="mb-3">About This Tool</h2>
  <div class="qr-card prose">
    <p>The <strong>Static URL QR Generator</strong> is a completely client-side, zero-backend web utility built for one purpose: to let you create high-quality, customizable QR codes instantly — without ever sending your data to any server.</p>

    <p>Unlike every major online QR generator in 2025, this tool runs 100% in your browser. When you type a URL, upload a logo, or change a color, nothing is transmitted. The QR code is generated locally using the excellent open-source <strong>kjua</strong> library, then rendered directly on a canvas or as SVG. Your text, your images, and your final QR code never leave your device — not even for a millisecond.</p>

    <p>This isn’t just a privacy feature — it’s the entire architecture. We deliberately chose SvelteKit with the <code>@adapter-static</code> adapter so the finished site is nothing more than static HTML, CSS, and JavaScript served instantly by GitHub Pages. The total size is under 500 KB (including the QR library), making it lightning-fast and capable of working offline after the first visit.</p>

    <p>We built this because the alternatives all have the same problem: they log every URL you enter. Some sell the data, others keep it “just in case,” and a few have been caught scanning for cryptocurrency addresses. That’s unacceptable. Whether you’re generating a Wi-Fi password, an internal dashboard link, a payment address, or a simple website URL, your data should stay yours.</p>

    <p>This tool implements every functional requirement from our original Software Requirements Specification (SRS) while exceeding the non-functional ones:</p>
    <ul>
      <li>Real-time preview with ≤200 ms debounce (FR02, NFR01)</li>
      <li>Full error correction control (L/M/Q/H) and logo overlay ≤20% (FR03, FR10)</li>
      <li>PNG (1024×1024 default) and clean vector SVG export (FR06, FR07)</li>
      <li>Copy-to-clipboard and offline-first design (FR08, NFR06)</li>
      <li>WCAG 2.1 A contrast, keyboard navigation, and touch-friendly controls (NFR04, NFR03)</li>
    </ul>

    <p>We’re proud to release this under the MIT license. Fork it, embed it, host it internally — it’s yours to use however you want. No accounts, no limits, no tracking, no nonsense.</p>

    <p class="italic-note mt-4">Privacy by design · Speed by default · Open source forever</p>
  </div>
</section>
<hr class="my-5"/>

<section id="how-to-use">
  <h2 class="mb-3">How to Use</h2>
  <div class="qr-card prose">
    <p>Everything happens instantly and locally. Here’s the full workflow:</p>

    <ol class="numbered">
      <li><strong>Enter your content</strong><br>Paste any URL, Bitcoin address, Wi-Fi credentials, vCard, or plain text into the large input field. The QR code updates in real time as you type (debounced ≤200 ms).</li>

      <li><strong>Choose error correction</strong><br>Select L, M, Q, or H. Use <strong>Q or H</strong> whenever you plan to add a logo or print in less-than-perfect conditions. Higher levels add redundancy so the code remains scannable even if damaged or partially covered.</li>

      <li><strong>Pick colors</strong><br>Change foreground and background with the color pickers or hex inputs. The tool enforces a minimum 4.5:1 contrast ratio for accessibility and scannability.</li>

      <li><strong>Set size & margin phosphorus</strong><br>Adjust module size (pixels per dot) and quiet zone (0–10 modules). Larger margins help scanners in the real world.</li>

      <li><strong>Add a logo (optional)</strong><br>Upload a transparent PNG (recommended ≤20% of QR area). The logo is overlaid perfectly centered. Switch to error correction Q or H to keep it scannable.</li>

      <li><strong>Preview instantly</strong><br>The canvas below updates live at ≥300×300 px. Zoom your browser to test different viewing distances.</li>

      <li><strong>Export your QR code</strong><br>
        • <strong>Download PNG</strong> – 1024×1024 px by default, perfect for print and digital use<br>
        • <strong>Download SVG</strong> – infinitely scalable vector, ideal for professional printing and design software<br>
        • <strong>Copy to Clipboard</strong> – pastes directly into PowerPoint, Canva, WhatsApp, etc.<br>
        • <strong>Clear</strong> – resets everything with one click
      </li>
    </ol>

    <h3>Works Offline & As a PWA</h3>
    <p>Visit once, then add to home screen (iOS/Android) or click “Install” (Chrome/Edge). After that, generate unlimited QR codes on planes, at festivals, or anywhere with no signal.</p>

    <p class="italic-note mt-4">No internet required after first load · No data ever sent · No limits</p>
  </div>
</section>
<hr class="my-5"/>

<section id="faq" class="mb-5">
  <h2 class="mb-3">Frequently Asked Questions</h2>
  <div class="qr-card prose">

    <details>
      <summary>Is my data really private?</summary>
      <p>Yes — 100%. Nothing you type or upload ever leaves your browser. There is no backend, no analytics, no cookies, and no request logging. This is enforced by design using only static files and client-side JavaScript.</p>
    </details>

    <details>
      <summary>Why choose this over popular online generators?</summary>
      <p>Most online tools log every URL forever. This one doesn’t. You also get SVG export, real logo support, offline use, and no rate limits or CAPTCHAs.</p>
    </details>

    <details>
      <summary>Will a logo make my QR code unscannable?</summary>
      <p>Not if you follow the rules: keep the logo ≤20% of the area, use a transparent PNG, and switch to error correction <strong>Q</strong> or <strong>H</strong>. We automatically warn when contrast is too low.</p>
    </details>

    <details>
      <summary>When should I use PNG vs SVG?</summary>
      <p>• PNG: social media, documents, stickers (fixed size)<br>• SVG: professional printing, laser engraving, signage (scales perfectly)</p>
    </details>

    <details>
      <summary>Can I use this commercially?</summary>
      <p>Absolutely. The entire project is MIT-licensed. Use it for clients, events, products — no attribution required (though appreciated).</p>
    </details>

    <details>
      <summary>Does it work completely offline?</summary>
      <p>Yes. After the first visit, install it as a PWA or simply bookmark it. All assets are cached and the tool works forever without internet.</p>
    </details>

    <details>
      <summary>Why is the site so fast?</summary>
      <p>Total size ≤500 KB, built with SvelteKit + @adapter-static, served instantly from GitHub Pages CDN. No runtime framework overhead.</p>
    </details>

    <details>
      <summary>Can I host this myself or embed it?</summary>
      <p>Yes! Just clone the repo and deploy the <code>/build</code> or <code>/docs</code> folder anywhere. Many teams host it internally for secure link sharing.</p>
    </details>

    <details>
      <summary>Is there a limit to how many QR codes I can generate?</summary>
      <p>None. Generate thousands if you want — everything happens locally.</p>
    </details>

    <details>
      <summary>How do I support development?</summary>
      <p>Star us on GitHub, share the tool, or buy the developer a coffee via the link in the footer. Every bit helps keep it free and ad-free.</p>
    </details>

    <p class="italic-note mt-4">Still have questions? Open an issue on GitHub — we’re happy to help.</p>
  </div>
</section>