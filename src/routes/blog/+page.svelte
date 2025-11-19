<script lang="ts">
  import { base } from '$app/paths';

  const posts = [
    {
      href: '/blog/posts/post1',
      title: 'What Is a Static QR Code Generator?',
      description: 'Discover why a fully client-side, no-server QR generator is the most private and reliable option in 2025.'
    },
    {
      href: '/blog/posts/post2',
      title: 'Why Client-Side QR Generation Beats Online Tools',
      description: 'No data sent to servers, works offline, zero tracking — the privacy-first advantages explained.'
    },
    {
      href: '/blog/posts/post3',
      title: 'Choosing the Right Error Correction Level (L/M/Q/H)',
      description: 'Learn when to use Low, Medium, Quartile, or High error correction for maximum reliability vs. density.'
    },
    {
      href: '/blog/posts/post4',
      title: 'How to Safely Add a Logo to Your QR Code',
      description: 'Best practices for centered logo overlays: size limits, transparency, and maintaining scannability.'
    },
    {
      href: '/blog/posts/post5',
      title: 'PNG vs SVG QR Codes: When to Use Each Format',
      description: 'Understand the difference between raster PNG and vector SVG downloads — and which one you really need.'
    },
    {
      href: '/blog/posts/post6',
      title: 'Yes, This QR Generator Works Completely Offline',
      description: 'How to install it as a PWA and generate QR codes with no internet connection — perfect for events and field work.'
    },
    {
      href: '/blog/posts/post7',
      title: '7 QR Code Design Best Practices for 2025',
      description: 'Contrast, quiet zones, color inversion risks, sizing tips, and real-world testing advice.'
    }
  ];
</script>

<svelte:head>
  <title>Blog | Static URL QR Generator</title>
  <meta name="description" content="Tutorials, tips, and in-depth guides for creating high-quality, private, customizable QR codes — 100% client-side with zero data collection." />
  <meta property="og:title" content="Blog | Static URL QR Generator" />
  <meta property="og:description" content="Learn how to create fast, beautiful, and truly private QR codes using our fully browser-based tool." />
  <meta property="og:url" content="{base}/blog" />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in blog-index">
  <header class="blog-header">
    <h1>Static URL QR Generator Blog</h1>
    <p class="subtitle">
      In-depth articles, tutorials, and best practices for creating fast, private, and beautiful QR codes using our <strong>100% client-side web tool</strong>.<br>
      Everything runs in your browser — no servers, no tracking, no accounts, no data ever leaves your device.
    </p>
  </header>

  <div class="posts-grid">
    {#each posts as post}
      <a href="{base}{post.href}" class="card post-card">
        <div class="card-body">
          <h2 class="post-title">{post.title}</h2>
          <p class="post-description">{post.description}</p>
          <span class="read-more">Read Article →</span>
        </div>
      </a>
    {/each}
  </div>
</div>

<style>
  .blog-index {
    padding-top: 2rem;
    padding-bottom: 4rem;
  }

  .blog-header {
    text-align: center;
    margin-bottom: 3rem;
    border-bottom: 1px solid var(--border-color);
    padding-bottom: 2rem;
  }

  .blog-header h1 {
    font-size: 2.8rem;
    margin-bottom: 1rem;
  }

  .subtitle {
    font-size: 1.15rem;
    color: var(--text-secondary);
    max-width: 780px;
    margin: 0 auto;
    line-height: 1.8;
  }

  .posts-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    gap: 2rem;
  }

  .post-card {
    background: var(--card-bg);
    border: 1px solid var(--border-color);
    border-radius: 12px;
    overflow: hidden;
    transition: transform 0.25s ease, box-shadow 0.25s ease;
    text-decoration: none;
  }

  .post-card:hover {
    transform: translateY(-6px);
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.12);
  }

  .card-body {
    padding: 1.6rem;
    display: flex;
    flex-direction: column;
    height: 100%;
  }

  .post-title {
    font-size: 1.38rem;
    font-weight: 600;
    color: var(--accent-secondary);
    margin-bottom: 0.8rem;
    line-height: 1.35;
  }

  .post-description {
    color: var(--text-secondary);
    flex-grow: 1;
    margin-bottom: 1.3rem;
    line-height: 1.65;
  }

  .read-more {
    color: var(--accent-primary);
    font-weight: 600;
    font-size: 1.02rem;
    align-self: flex-start;
    transition: transform 0.2s ease;
  }

  .post-card:hover .read-more {
    transform: translateX(8px);
  }
</style>