<script>
    export let onDownloadPNG;
    export let onDownloadSVG;
    export let onCopy;
    export let onClear;
</script>

<div class="d-flex flex-wrap gap-2 mt-3">

    <button class="btn btn-primary" on:click={onDownloadPNG}>
        Download PNG
    </button>

    <button class="btn btn-secondary" on:click={onDownloadSVG}>
        Download SVG
    </button>

    <button class="btn btn-success" on:click={onCopy}>
        Copy
    </button>

    <button class="btn btn-outline-danger" on:click={onClear}>
        Clear
    </button>

</div>
