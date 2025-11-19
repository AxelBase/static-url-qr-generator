<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>This QR Generator Works 100% Offline (Here’s How)</title>
  <meta name="description" content="Generate unlimited QR codes with no internet — on planes, at events, in factories — using our PWA-capable static tool." />
  <meta property="og:title" content="This QR Generator Works Completely Offline" />
  <meta property="og:description" content="No Wi-Fi? No problem. Install once, generate forever." />
  <meta property="og:url" content="{base}/blog/posts/post6" />
  <meta property="og:type" content="article" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/blog">Blog</a>
    <span>/</span>
    <p>Works Completely Offline</p>
  </div>

  <article class="prose">
    <h1>This QR Generator Works 100% Offline (Here’s How)</h1>
    <p class="post-meta">Published: November 19, 2025</p>

    <p>Because the entire app is under 500 KB of static files and uses no backend, it works perfectly without internet after the first visit.</p>

    <h2>How to Use It Offline</h2>
    <ul>
      <li>Visit once on Wi-Fi → everything caches automatically</li>
      <li>Or click “Install” (Chrome/Edge) or “Add to Home Screen” (iOS/Android)</li>
      <li>Now open from your apps menu — works on planes, ships, remote sites</li>
    </ul>

    <h2>Real Offline Use Cases</h2>
    <p>Event organizers generate table numbers on-site. Factories print asset tags in areas with no signal. Field technicians create Wi-Fi QR codes in basements. Teachers use it during school network outages.</p>

    <h2>Technical Details</h2>
    <p>Built with SvelteKit + @adapter-static → GitHub Pages serves pure files. Optional service worker (under 2 KB) caches everything. kjua library runs entirely in-browser.</p>

    <h2>FAQ</h2>
    <details>
      <summary>Does offline mode limit features?</summary>
      <p>No — colors, logos, SVG export, clipboard copy — everything works.</p>
    </details>
    <details>
      <summary>How long does it stay cached?</summary>
      <p>Forever, until you manually clear site data.</p>
    </details>
    <details>
      <summary>Can I share the offline version?</summary>
      <p>Yes — just zip the built /docs folder and send it. Works from USB too.</p>
    </details>

    <p class="italic-note">Internet optional. QR codes required.</p>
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
