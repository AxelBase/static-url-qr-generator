<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Terms & Conditions | Static URL QR Generator</title>
  <meta name="description" content="Terms of use for our free, open-source, client-side QR code generator." />
  <meta property="og:title" content="Terms & Conditions | Static URL QR Generator" />
  <meta property="og:description" content="Free to use, modify, and distribute. No warranty, no liability." />
  <meta property="og:url" content="{base}/terms" />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/">Home</a>
    <span>/</span>
    <p>Terms & Conditions</p>
  </div>

  <article class="prose">
    <h1>Terms & Conditions</h1>
    <p class="post-meta">Last updated: November 19, 2025</p>

    <h2>1. Acceptance of Terms</h2>
    <p>By accessing or using the <strong>Static URL QR Generator</strong> (“the tool”), you agree to these Terms & Conditions. If you do not agree, please do not use the tool.</p>

    <h2>2. Nature of the Tool</h2>
    <p>This is a <strong>free, open-source, client-side web utility</strong> hosted on GitHub Pages. It has no server component, no user accounts, and no paid features. Everything runs in your browser using JavaScript.</p>

    <h2>3. License to Use</h2>
    <p>You are granted a <strong>worldwide, royalty-free, perpetual license</strong> to use this tool for personal or commercial purposes, including generating unlimited QR codes, installing it offline, or embedding it in your own projects.</p>

    <h2>4. No Warranty</h2>
    <p>The tool is provided <strong>“as is”</strong> and <strong>“as available”</strong> without any warranties, express or implied. We do not guarantee:</p>
    <ul>
      <li>100% scannability of generated QR codes (user settings affect reliability)</li>
      <li>Availability (GitHub Pages may have outages)</li>
      <li>Fitness for any particular purpose</li>
    </ul>

    <h2>5. Limitation of Liability</h2>
    <p>To the fullest extent permitted by law, the developers and hosting providers shall not be liable for any direct, indirect, incidental, or consequential damages arising from:</p>
    <ul>
      <li>Unscannable or incorrect QR codes</li>
      <li>Data loss, privacy breaches on your device, or misuse of generated codes</li>
      <li>Interruptions due to GitHub Pages or browser changes</li>
    </ul>

    <h2>6. User Responsibilities</h2>
    <p>You are solely responsible for:</p>
    <ul>
      <li>The content you encode (URLs, text, images)</li>
      <li>Testing QR codes before printing or distribution</li>
      <li>Ensuring adequate error correction and contrast when customizing</li>
      <li>Not using the tool for unlawful or harmful purposes</li>
    </ul>

    <h2>7. Intellectual Property</h2>
    <p>The source code is licensed under the <strong>MIT License</strong>. You may fork, modify, and redistribute it freely. The name “Static URL QR Generator” and associated branding are open for non-commercial use.</p>

    <h2>8. Termination</h2>
    <p>We reserve the right to suspend or terminate access to the hosted version at any time, without notice (though the code remains publicly available).</p>

    <h2>9. Governing Law</h2>
    <p>These terms are governed by the laws of open-source common sense and the GitHub Terms of Service.</p>

    <p class="italic-note"><strong>Use freely. Test thoroughly. Take responsibility.</strong> That’s the deal.</p>
  </article>
</div>

<style>
  .post-layout { max-width: 800px; padding: 2rem 0 4rem; margin: 0 auto; }
  .breadcrumbs { display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1.5rem; font-size: 0.9rem; color: var(--text-secondary); }
  .breadcrumbs a { color: var(--accent-secondary); text-decoration: none; }
  .breadcrumbs a:hover { text-decoration: underline; }
  .prose .post-meta { color: var(--text-secondary); font-size: 0.9rem; border-bottom: 1px solid var(--border-color); padding-bottom: 1rem; margin-bottom: 2rem; }
  .prose h1 { font-size: 2.5rem; color: var(--accent-secondary); margin-bottom: 0.5rem; }
  .prose h2 { margin-top: 2.5rem; color: var(--accent-secondary); border-bottom: 1px solid var(--secondary-bg); padding-bottom: 0.5rem; }
  .prose ul { list-style-type: '→ '; padding-left: 1.5rem; margin: 1rem 0; }
  .prose ul li { padding-left: 0.5rem; margin-bottom: 0.5rem; }
  .prose ul li::marker { color: var(--accent-primary); }
  .prose .italic-note { font-style: italic; text-align: center; margin-top: 3rem; color: var(--text-secondary); font-size: 1.1rem; }
</style>