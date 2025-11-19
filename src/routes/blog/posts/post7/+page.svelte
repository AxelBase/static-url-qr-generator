<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>7 QR Code Design Best Practices for 2025</title>
  <meta name="description" content="Avoid common mistakes: contrast, quiet zones, color inversion, sizing, and testing tips for perfect scannability." />
  <meta property="og:title" content="7 QR Code Design Best Practices for 2025" />
  <meta property="og:description" content="Stop making ugly, broken QR codes. Follow these rules instead." />
  <meta property="og:url" content="{base}/blog/posts/post7" />
  <meta property="og:type" content="article" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/blog">Blog</a>
    <span>/</span>
    <p>7 QR Code Design Best Practices</p>
  </div>

  <article class="prose">
    <h1>7 QR Code Design Best Practices for 2025</h1>
    <p class="post-meta">Published: November 19, 2025</p>

    <p>Beautiful QR codes get scanned. Broken ones get ignored. Here are the rules that separate professionals from amateurs.</p>

    <h2>The 7 Rules</h2>
    <ol>
      <li><strong>Never invert colors</strong> — Dark modules on light background only</li>
      <li><strong>Minimum contrast ratio 4.5:1</strong> — Test with accessibility tools</li>
      <li><strong>Quiet zone = 4 modules minimum</strong> — No text or borders touching edges</li>
      <li><strong>Print size ≥ 2 cm (0.8 in)</strong> for reliable scanning</li>
      <li><strong>Use SVG for print, PNG for digital</strong></li>
      <li><strong>Test with real phones</strong> — Not just online validators</li>
      <li><strong>Error correction Q or H when customizing</strong></li>
    </ol>

    <h2>Biggest Mistakes We Still See</h2>
    <p>White QR on black background. Tiny 1 cm codes. Logos covering 40% of the area. Placing QR in corners with no margin. All instantly reduce scan success.</p>

    <h2>Quick Test Checklist</h2>
    <ul>
      <li>Scans in under 1 second from 30 cm away?</li>
      <li>Works on old Android and iPhone?</li>
      <li>Still scans when printed and crumpled?</li>
    </ul>

    <h2>FAQ</h2>
    <details>
      <summary>Can I use brand colors?</summary>
      <p>Yes — as long as foreground is significantly darker than background.</p>
    </details>
    <details>
      <summary>Are rounded modules safe?</summary>
      <p>Yes — modern scanners handle them fine.</p>
    </details>

    <p class="italic-note">Good design isn’t decoration — it’s functionality.</p>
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

  .prose h1, .prose h2 {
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
