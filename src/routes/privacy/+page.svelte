<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Privacy Policy | Static URL QR Generator</title>
  <meta name="description" content="We collect nothing. Your URLs, text, and logos never leave your browser. Full privacy policy for our 100% client-side QR tool." />
  <meta property="og:title" content="Privacy Policy | Static URL QR Generator" />
  <meta property="og:description" content="Zero tracking, zero servers, zero data collection — by design." />
  <meta property="og:url" content="{base}/privacy" />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/">Home</a>
    <span>/</span>
    <p>Privacy Policy</p>
  </div>

  <article class="prose">
    <h1>Privacy Policy</h1>
    <p class="post-meta">Effective Date: November 19, 2025</p>

    <h2>1. Our Promise: We Collect Nothing</h2>
    <p>The <strong>Static URL QR Generator</strong> is a fully client-side web application. This means <strong>every character you type, every logo you upload, and every QR code you generate never leaves your device</strong>. There is no backend, no database, no logging, and no third-party analytics.</p>

    <h2>2. What We Do Not Collect</h2>
    <ul>
      <li><strong>No URLs or text input</strong> — processed only in your browser’s memory</li>
      <li><strong>No uploaded images or logos</strong> — converted to data URLs locally</li>
      <li><strong>No IP addresses, browser fingerprints, or location data</strong></li>
      <li><strong>No cookies, localStorage persistence, or tracking pixels</strong></li>
      <li><strong>No analytics</strong> — we don’t use Google Analytics, Plausible, Umami, or any tracker</li>
    </ul>

    <h2>3. How It Actually Works</h2>
    <p>All QR code generation uses the open-source <strong>kjua</strong> library running entirely in your browser. When you click “Download” or “Copy,” your browser creates the file or clipboard data — <em>we never see it</em>. The entire site is under 500 KB and can work offline after the first visit.</p>

    <h2>4. Third-Party Scripts</h2>
    <p>We load <strong>only one optional external resource</strong>: kjua.js (with Subresource Integrity when served via CDN). It contains no tracking. All other assets (Bootstrap, icons) are served locally from GitHub Pages.</p>

    <h2>5. Offline & PWA Mode</h2>
    <p>When you install this tool as a Progressive Web App, everything is cached locally. Even then, <strong>no data is ever sent anywhere</strong>.</p>

    <h2>6. Security & Responsibility</h2>
    <p>Because nothing is transmitted, the greatest risk is your own device security. We recommend using up-to-date browsers and avoiding public computers for sensitive links (e.g., crypto wallets, internal tools).</p>

    <h2>7. Compliance by Default</h2>
    <p>Since we collect zero personal data, this tool inherently complies with <strong>GDPR, CCPA, LGPD, and all privacy regulations</strong> — there is simply nothing to protect, delete, or export.</p>

    <h2>8. Changes to This Policy</h2>
    <p>If we ever change our no-collection stance (highly unlikely), we will update this page and the commit history on GitHub.</p>

    <h2>9. Contact</h2>
    <p>Open an issue on our public GitHub repository or check the README for contact details.</p>

    <p class="italic-note"><strong>Your privacy isn’t a feature — it’s the entire architecture.</strong></p>
  </article>
</div>

<style>
  /* Same shared styles as blog posts */
  .post-layout { max-width: 800px; padding: 2rem 0 4rem; }
  .breadcrumbs { font-size: 0.9rem; color: var(--text-secondary); gap: 0.5rem; margin-bottom: 1.5rem; display: flex; align-items: center; }
  .breadcrumbs a { color: var(--accent-secondary); }
  .prose .post-meta { color: var(--text-secondary); font-size: 0.9rem; border-bottom: 1px solid var(--border-color); padding-bottom: 1rem; margin-bottom: 2rem; }
  .prose h1 { font-size: 2.5rem; color: var(--accent-secondary); }
  .prose h2 { margin-top: 2.5rem; color: var(--accent-secondary); border-bottom: 1px solid var(--secondary-bg); padding-bottom: 0.5rem; }
  .prose ul { list-style-type: '→ '; padding-left: 1.5rem; }
  .prose .italic-note { font-style: italic; text-align: center; margin-top: 3rem; color: var(--text-secondary); }
</style>