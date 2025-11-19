<script>
    // exported so parent can bind:containerRef to receive the inner div DOM node
    export let containerRef;
</script>

<div class="mt-3 text-center">
    <div
        bind:this={containerRef}
        class="border rounded p-3 mx-auto"
        style="width: min(100%, 340px); height: auto; background: #fff;"
        aria-label="QR preview"
    ></div>

    <div class="small text-muted mt-2" role="note" aria-hidden="true">
        Tip: Light-on-light color combinations may reduce scannability.
    </div>
</div>
