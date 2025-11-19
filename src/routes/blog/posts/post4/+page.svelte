<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>How to Safely Add a Logo to Your QR Code (Without Breaking It)</title>
  <meta name="description" content="Step-by-step guide to adding a centered logo or image overlay to QR codes while keeping them 100% scannable." />
  <meta property="og:title" content="How to Safely Add a Logo to Your QR Code" />
  <meta property="og:description" content="Learn the exact size limits, transparency rules, and error correction tricks that make branded QR codes reliable." />
  <meta property="og:url" content="{base}/blog/posts/post4" />
  <meta property="og:type" content="article" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/blog">Blog</a>
    <span>/</span>
    <p>How to Safely Add a Logo to Your QR Code</p>
  </div>

  <article class="prose">
    <h1>How to Safely Add a Logo to Your QR Code (Without Breaking It)</h1>
    <p class="post-meta">Published: November 19, 2025</p>

    <p>Adding a logo makes QR codes recognizable and beautiful — but if done wrong, they become unreadable. Our static generator supports centered image overlays with full control, and here’s exactly how to do it right.</p>

    <h2>The Golden Rules</h2>
    <ul>
      <li>Logo must cover <strong>no more than 20%</strong> of the total QR area (15% is safer)</li>
      <li>Use a <strong>transparent PNG</strong> with simple shapes — avoid fine text or gradients</li>
      <li>Always increase error correction to <strong>Q or H</strong> when adding a logo</li>
      <li>Keep at least 4–6 modules of quiet zone around the entire code</li>
      <li>Center the logo perfectly — never offset</li>
    </ul>

    <h2>Why Error Correction Is Critical</h2>
    <p>A logo damages the underlying data modules. Level H can recover up to 30% damage, meaning even a bold logo in the center won’t break scannability. Level M (15%) is usually not enough for visible logos.</p>

    <h2>Best File Format & Preparation</h2>
    <p>Use a high-resolution transparent PNG (at least 500×500 px). Remove complex backgrounds. Simple icons (like brand marks) work far better than full photographs.</p>

    <h2>Real-World Testing Tip</h2>
    <p>After generating, test with multiple phones (iPhone, Android, old models) at different angles and distances. If it fails once, reduce logo size or increase error correction.</p>

    <h2>FAQ</h2>
    <details>
      <summary>Can I add text instead of a logo?</summary>
      <p>Only if it’s bold and high-contrast. Fine text almost always fails.</p>
    </details>
    <details>
      <summary>Is 25% coverage ever safe?</summary>
      <p>Rarely. Only with Level H, perfect printing, and ideal scanning conditions.</p>
    </details>
    <details>
      <summary>Should the logo have a white border?</summary>
      <p>Yes — a thin white padding (2–4 px) dramatically improves reliability.</p>
    </details>

    <p class="italic-note">A beautiful QR code that doesn’t scan is just a pretty square.</p>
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
