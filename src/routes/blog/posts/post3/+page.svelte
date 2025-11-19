<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Choosing the Right QR Error Correction Level (L/M/Q/H)</title>
  <meta name="description" content="L vs M vs Q vs H — understand QR code error correction levels and when to use each for maximum reliability." />
  <meta property="og:title" content="Choosing the Right QR Error Correction Level (L/M/Q/H)" />
  <meta property="og:description" content="Don’t guess — learn exactly which error correction level your QR code needs." />
  <meta property="og:url" content="{base}/blog/posts/post3" />
  <meta property="og:type" content="article" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/blog">Blog</a>
    <span>/</span>
    <p>Choosing the Right Error Correction Level</p>
  </div>

  <article class="prose">
    <h1>Choosing the Right QR Error Correction Level (L/M/Q/H)</h1>
    <p class="post-meta">Published: November 19, 2025</p>

    <p>One of the most powerful — and least understood — features of QR codes is <strong>error correction</strong>. It allows a QR code to be scanned even if damaged, dirty, or partially covered (like with a logo).</p>

    <p>There are four levels: <strong>L, M, Q, and H</strong>. Each trades data density for resilience.</p>

    <h2>The Four Levels Explained</h2>
    <ul>
      <li><strong>L (Low)</strong> — ~7% damage recovery<br>Best for clean environments, maximum data capacity</li>
      <li><strong>M (Medium)</strong> — ~15% recovery<br>Default choice for most uses</li>
      <li><strong>Q (Quartile)</strong> — ~25% recovery<br>Great balance of size and durability</li>
      <li><strong>H (High)</strong> — ~30% recovery<br>Ideal for logos, harsh conditions, or small print sizes</li>
    </ul>

    <h2>When to Use Each Level</h2>
    <p>Use <strong>H</strong> when adding a centered logo (it needs the extra redundancy). Use <strong>Q</strong> for outdoor posters or packaging. Use <strong>M</strong> for business cards and marketing materials. Use <strong>L</strong> only when space is extremely tight and conditions are perfect.</p>

    <h2>Pro Tip</h2>
    <p>Even with a logo, you rarely need more than <strong>Q</strong> if the logo is under 20% of the QR area and placed centrally.</p>

    <h2>FAQ</h2>
    <details>
      <summary>Does higher correction make the code bigger?</summary>
      <p>Yes — more dots are used for redundancy, increasing module count.</p>
    </details>
    <details>
      <summary>Can I scan a damaged H-level code with any phone?</summary>
      <p>Yes — all modern phones support all four levels natively.</p>
    </details>

    <p class="italic-note">Error correction isn’t a backup plan — it’s insurance for real-world use.</p>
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
