<script lang="ts">
    import { base } from "$app/paths";
    import { fly } from 'svelte/transition';
    import { onMount } from 'svelte';
    import '../app.css';

    // Current Year for Footer
    const currentYear = new Date().getFullYear();

    // PayPal Donation Logic
    const paypalUsername = 'AxelLab427'; // !!! REMEMBER TO REPLACE THIS !!!
    const donationAmounts = [1, 3, 5, 10];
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

        // Use capture phase (true) to ensure the click is caught before any inner elements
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
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12.35,22.2L12,22A10,10,0,0,1,2,12V10A2,2,0,0,1,4,8H7.2A5.13,5.13,0,0,1,12,3A5.13,5.13,0,0,1,16.8,8H20A2,2,0,0,1,22,10V12A10,10,0,0,1,12.35,22.2M4,10V12A8,8,0,0,0,12,20A8,8,0,0,0,20,12V10H16.8A5.11,5.11,0,0,1,12.5,5.12A5.15,5.15,0,0,1,7.2,10H4Z" />
                    </svg>
                    <span>Buy me a coffee</span>
                </button>

                {#if isDropdownOpen}
                    <div class="bmac-dropdown" transition:fly={{ y: -10, duration: 250 }}>
                        {#each donationAmounts as amount}
                            <a
                                href={`https://paypal.me/${paypalUsername}/${amount}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                on:click={closeDropdown}
                            >
                                ${amount}
                            </a>
                        {/each}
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