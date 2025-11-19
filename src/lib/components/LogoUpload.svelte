<script>
    export let logoFile = null;
    export let onLogoChange;

    let previewUrl = null;
    const id = "logo-" + Math.random().toString(36).slice(2);

    function handleFile(e) {
        const file = e.target.files[0];
        logoFile = file || null;

        previewUrl = logoFile ? URL.createObjectURL(logoFile) : null;
        onLogoChange?.(logoFile);
    }

    function clearLogo() {
        logoFile = null;
        previewUrl = null;
        onLogoChange?.(null);
    }
</script>

<div class="mb-3">
    <label class="form-label fw-bold" for={id}>Logo Overlay (optional)</label>

    <input
        id={id}
        type="file"
        accept="image/png, image/jpeg, image/svg+xml"
        class="form-control"
        on:change={handleFile}
    />

    {#if previewUrl}
        <div class="mt-2">
            <img
                src={previewUrl}
                alt="Logo preview"
                style="max-width: 80px; max-height: 80px;"
                class="border rounded"
            />
            <button type="button" class="btn btn-sm btn-outline-danger ms-2" on:click={clearLogo}>
                Remove
            </button>
        </div>
    {/if}
</div>
