<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>PNG vs SVG QR Codes: When to Download Each Format</title>
  <meta name="description" content="Understand when to use raster PNG versus vector SVG QR codes for print, web, and digital signage." />
  <meta property="og:title" content="PNG vs SVG QR Codes: When to Use Each" />
  <meta property="og:description" content="The complete guide to choosing between pixel-perfect PNG and infinitely scalable SVG." />
  <meta property="og:url" content="{base}/blog/posts/post5" />
  <meta property="og:type" content="article" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/blog">Blog</a>
    <span>/</span>
    <p>PNG vs SVG QR Codes</p>
  </div>

  <article class="prose">
    <h1>PNG vs SVG QR Codes: When to Download Each Format</h1>
    <p class="post-meta">Published: November 19, 2025</p>

    <p>Our generator lets you download in both PNG and SVG. They’re not interchangeable — choosing wrong can ruin print quality or file size.</p>

    <h2>Use PNG When…</h2>
    <ul>
      <li>You need a fixed size (e.g., 1024×1024 px for stickers)</li>
      <li>Uploading to social media, email signatures, or Canva</li>
      <li>Embedding in PowerPoint, Word, or Google Docs</li>
      <li>You want a tiny file with transparency support</li>
    </ul>

    <h2>Use SVG When…</h2>
    <ul>
      <li>Printing at any size (billboards, business cards, packaging)</li>
      <li>You need perfect sharpness at 1000% zoom</li>
      <li>Changing colors later (SVG is pure code)</li>
      <li>Embedding in websites or apps (tiny file, responsive)</li>
      <li>Working with professional design tools (Figma, Illustrator)</li>
    </ul>

    <h2>File Size Reality</h2>
    <p>A typical 1024×1024 PNG is ~40–80 KB. The same QR in SVG is usually under 8 KB — and scales forever without quality loss.</p>

    <h2>Pro Tip</h2>
    <p>Always export SVG for print. Printers love vector. Never send a 300 dpi PNG when a 2 KB SVG does the job perfectly.</p>

    <h2>FAQ</h2>
    <details>
      <summary>Can SVG QR codes have logos?</summary>
      <p>Yes — our tool embeds the logo directly into the SVG as a data URI.</p>
    </details>
    <details>
      <summary>Do all phones scan colored SVGs?</summary>
      <p>Yes — as long as contrast is ≥4.5:1 (which our tool enforces).</p>
    </details>

    <p class="italic-note">PNG for screens. SVG for everything else.</p>
  </article>
</div>

<style>
  .post-layout {
    max-width: 800px;
    padding-top: 2rem;
    padding-bottom: 4rem;
  }

  .breadcrumbs {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 1.5rem;
    font-size: 0.9rem;
    color: var(--text-secondary);
  }
  .breadcrumbs a {
    color: var(--accent-secondary);
  }
  .breadcrumbs a:hover {
    text-decoration: underline;
  }
  .breadcrumbs p {
    margin: 0;
  }

  .prose {
    line-height: 1.8;
  }

  .prose .post-meta {
    color: var(--text-secondary);
    font-size: 0.9rem;
    margin-bottom: 2rem;
    border-bottom: 1px solid var(--border-color);
    padding-bottom: 1rem;
  }

  .prose h1, .prose h2{
    color: var(--accent-secondary);
  }

  .prose h1 {
    font-size: 2.5rem;
    margin-bottom: 0.5rem;
  }

  .prose h2 {
    margin-top: 2.5rem;
    border-bottom: 1px solid var(--secondary-bg);
    padding-bottom: 0.5rem;
  }
  
  .prose p {
    color: var(--text-primary);
  }

  .prose ul {
    list-style-type: '→ ';
    padding-left: 1.5rem;
    color: var(--text-primary);
  }
  .prose ul li::marker {
    color: var(--accent-primary);
  }
  .prose ul li {
    padding-left: 0.5rem;
    margin-bottom: 0.5rem;
  }

  .prose details {
    background: var(--secondary-bg);
    border: 1px solid var(--border-color);
    border-radius: 6px;
    padding: 1rem;
    margin-bottom: 1rem;
    transition: background-color 0.2s ease;
  }
  
  .prose details[open] {
    background-color: var(--card-bg);
  }

  .prose summary {
    cursor: pointer;
    font-weight: 600;
    color: var(--accent-secondary);
    list-style: none;
  }
  
  .prose summary::-webkit-details-marker {
    display: none;
  }
  
  .prose summary::before {
    content: '+';
    margin-right: 0.75rem;
    color: var(--accent-primary);
    font-weight: bold;
    display: inline-block;
    transition: transform 0.2s ease;
  }

  .prose details[open] summary::before {
    transform: rotate(45deg);
  }
  
  .prose details p {
    margin-top: 1rem;
    padding-left: 1.5rem;
    border-left: 2px solid var(--accent-primary);
    color: var(--text-secondary);
  }

  .prose .italic-note {
    font-style: italic;
    color: var(--text-secondary);
    text-align: center;
    margin-top: 3rem;
  }
</style>
