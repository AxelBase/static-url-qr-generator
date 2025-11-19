<script>
    import { onMount } from 'svelte';

    export let fgColor = '#000000';
    export let bgColor = '#ffffff';

    export let onFgChange;
    export let onBgChange;

    const idFG = "fg-" + Math.random().toString(36).slice(2);
    const idBG = "bg-" + Math.random().toString(36).slice(2);

    // default server-safe state (assume not dismissed)
    let dismissed = false;

    function updateFg(e) { onFgChange?.(e.target.value); }
    function updateBg(e) { onBgChange?.(e.target.value); }

    // read/write sessionStorage only on the client
    onMount(() => {
        try {
            dismissed = sessionStorage.getItem('qr_color_warning_dismissed') === '1';
        } catch (e) {
            // ignore any sessionStorage errors in restrictive environments
            dismissed = false;
        }
    });

    function dismiss() {
        dismissed = true;
        try { sessionStorage.setItem('qr_color_warning_dismissed', '1'); } catch {}
    }
</script>

<div class="mb-3">
    <div class="form-label fw-bold">Colors</div>

    <div class="d-flex gap-3">

        <div>
            <label class="form-label small" for={idFG}>Foreground</label>
            <input
                id={idFG}
                type="color"
                class="form-control form-control-color"
                bind:value={fgColor}
                on:input={updateFg}
            />
        </div>

        <div>
            <label class="form-label small" for={idBG}>Background</label>
            <input
                id={idBG}
                type="color"
                class="form-control form-control-color"
                bind:value={bgColor}
                on:input={updateBg}
            />
        </div>

    </div>

    {#if !dismissed}
        <div
            class="alert alert-warning mt-2 mb-0 d-flex align-items-start justify-content-between p-2"
            role="status"
            aria-live="polite"
            style="font-size:0.9rem;"
        >
            <div class="me-2">
                <strong class="d-block">Color contrast notice</strong>
                Light foreground on light background may reduce QR scannability. Use a dark foreground or ensure high contrast for reliable scanning.
            </div>
            <button
                type="button"
                class="btn btn-sm btn-outline-secondary"
                aria-label="Dismiss color contrast warning"
                on:click={dismiss}
            >
                Dismiss
            </button>
        </div>
    {/if}
</div>
