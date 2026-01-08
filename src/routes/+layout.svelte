<script lang="ts">
    import { base } from "$app/paths";
    import { fly } from 'svelte/transition';
    import { onMount } from 'svelte';
    import '../app.css';

    // Current Year for Footer
    const currentYear = new Date().getFullYear();

    // Buy Me a Coffee + Bitcoin Logic (replacing PayPal)
    let isDropdownOpen = false;

    function toggleDropdown() {
        isDropdownOpen = !isDropdownOpen;
    }
    function closeDropdown() {
        isDropdownOpen = false;
    }

    /**
     * Svelte Action to handle clicks outside of a node.
     */
    function clickOutside(node: HTMLElement) {
        const handleClick = (event: MouseEvent) => {
            if (node && !node.contains(event.target as Node)) {
                node.dispatchEvent(new CustomEvent('click_outside'));
            }
        };

        document.addEventListener('click', handleClick, true);
       
        return {
            destroy() {
                document.removeEventListener('click', handleClick, true);
            }
        };
    }
</script>

<svelte:head>
    <link rel="stylesheet" href={base + "/bootstrap.min.css"} />
    <script src={base + "/kjua.min.js"}></script>
</svelte:head>

<header class="custom-navbar">
    <div class="navbar-content">
        <div style="display: flex; align-items: center; gap: 0.75rem;">
            <a href="{base}/" aria-label="Home">
                <img src="{base}/AxelLab-Logo.ico" alt="AxelBase Logo" class="navbar-brand-logo" />
            </a>
            <a class="navbar-brand-text" href="{base}/" style="text-decoration: none;">AxelBase</a>
        </div>

        <ul class="nav-links">
            <li><a class="nav-link" href="{base}/">Home</a></li>
            <li><a class="nav-link" href="{base}/#about">About</a></li>
            <li><a class="nav-link" href="{base}/#how-to-use">How to use</a></li>
            <li><a class="nav-link" href="{base}/#faq">FAQ</a></li>
            <li><a class="nav-link" href="{base}/blog">Blog</a></li>

            <li class="nav-item bmac-nav-item" use:clickOutside on:click_outside={closeDropdown}>
                <button class="bmac-button" on:click={toggleDropdown}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M2,21V19H20V21H2M20,8V5H4V8H20M20,10H4V13C4,14.38 4.5,15.63 5.31,16.58L11.64,19H12.36L18.69,16.58C19.5,15.63 20,14.38 20,13V10M16,2H8V2H16V2Z" />
                    </svg>
                    <span class="d-none d-sm-inline">Buy me a Coffee</span>
                    <span class="d-sm-none">Support</span>
                </button>

                {#if isDropdownOpen}
                    <div class="bmac-dropdown" transition:fly={{ y: -10, duration: 250 }}>
                        <a href="https://buymeacoffee.com/axelbase/extras" target="_blank" rel="noopener" on:click={closeDropdown}>
                            <span class="amount">$3</span> One Coffee
                        </a>
                        <a href="https://buymeacoffee.com/axelbase/extras" target="_blank" rel="noopener" on:click={closeDropdown}>
                            <span class="amount">$5</span> Two Coffees
                        </a>
                        <a href="https://buymeacoffee.com/axelbase/extras" target="_blank" rel="noopener" on:click={closeDropdown}>
                            <span class="amount">$10</span> Three Coffees
                        </a>

                        <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown} class="custom-amount">
                            Custom Amount
                        </a>

                        <a
                            href="bitcoin:bc1q3p0e6vt492m4w4fpz5m2cl4zcfuqqkgaj6myc9?label=AxelBase&message=Buy%20me%20a%20coffee"
                            on:click={closeDropdown}
                            class="custom-amount"
                        >
                            Buy via Crypto (Bitcoin)
                        </a>
                    </div>
                {/if}
            </li>
        </ul>
    </div>
</header>

<div class="container-main">
    <slot />
</div>

<footer class="custom-footer">
    <div class="footer-content">
        <div>
            &copy; AxelBase Static URL QR Generator – {currentYear}
        </div>
        <div>
            <a href="{base}/privacy" class="footer-link">Privacy</a>
            <a href="{base}/terms" class="footer-link">Terms</a>
        </div>
    </div>
</footer>

<style>
    /* COLOR DEFINITIONS */
    :root {
        --color-primary: #922B3E; /* Red Violet */
        --color-secondary: #89AC76; /* Pale Green */
        --color-text-dark: #212529;
        --color-text-light: #ffffff;
        --color-bg-white: #ffffff;
        --color-bg-light: #f8f9fa;
        --transition-duration: 0.3s;
    }

    .bmac-nav-item {
        position: relative;
    }

    .bmac-button {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        background: var(--color-primary);
        color: var(--color-text-light);
        border: 0;
        padding: 0.65rem 1.2rem;
        border-radius: 50px;
        font-size: 0.95rem;
        font-weight: 600;
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
        transition: all 0.3s ease;
        cursor: pointer;
    }

    .bmac-button:hover {
        background: var(--color-secondary);
        color: var(--color-text-dark);
        transform: translateY(-1px);
        box-shadow: 0 6px 12px rgba(0, 0, 0, 0.2);
    }

    .bmac-button svg {
        width: 20px;
        height: 20px;
    }

    .bmac-dropdown {
        position: absolute;
        top: 100%;
        right: 0;
        width: 240px;
        background: var(--color-bg-white);
        border-radius: 16px;
        box-shadow: 0 12px 32px rgba(146, 43, 62, 0.15); /* using primary color for shadow */
        overflow: hidden;
        border: 1px solid rgba(146, 43, 62, 0.1);
        margin-top: 0.5rem;
        z-index: 500;
    }

    .bmac-dropdown a {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 12px 20px;
        color: #333;
        text-decoration: none;
        font-size: 0.98rem;
        transition: all 0.2s ease;
    }

    .bmac-dropdown a:hover {
        background: var(--color-secondary);
        color: var(--color-primary);
        padding-left: 28px;
    }

    .bmac-dropdown .amount {
        font-weight: 700;
        color: var(--color-primary);
        font-size: 1.1rem;
    }

    .bmac-dropdown .custom-amount {
        font-weight: 600;
        color: var(--color-primary);
        border-top: 1px solid #eee;
        justify-content: center !important;
    }

    /* Mobile adjustments */
    @media (max-width: 768px) {
        .container-main { padding: 12px; padding-top: 70px; padding-bottom: 70px; }
        .navbar-content { flex-wrap: wrap; justify-content: center; gap: 0.5rem; }
        .nav-links { gap: 1rem; width: 100%; justify-content: center; padding-bottom: 0.5rem; }
        .bmac-dropdown { right: auto; left: 50%; transform: translateX(-50%); }
    }
</style>