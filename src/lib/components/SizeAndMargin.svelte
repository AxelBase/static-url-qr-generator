<script>
    export let size = 300;
    export let margin = 2;

    export let onSizeChange;
    export let onMarginChange;

    const idSize = "size-" + Math.random().toString(36).slice(2);
    const idMargin = "margin-" + Math.random().toString(36).slice(2);

    function updateSize(e) { onSizeChange?.(Number(e.target.value)); }
    function updateMargin(e) { onMarginChange?.(Number(e.target.value)); }
</script>

<div class="mb-3">
    <!-- replaced label (invalid) with heading div -->
    <div class="form-label fw-bold">Size & Margin</div>

    <div class="row g-3">

        <div class="col">
            <label class="form-label small" for={idSize}>Size (px)</label>
            <input
                id={idSize}
                type="number"
                min="100"
                max="2000"
                class="form-control"
                bind:value={size}
                on:input={updateSize}
            />
        </div>

        <div class="col">
            <label class="form-label small" for={idMargin}>Margin (0–10)</label>
            <input
                id={idMargin}
                type="number"
                min="0"
                max="10"
                class="form-control"
                bind:value={margin}
                on:input={updateMargin}
            />
        </div>

    </div>
</div>
