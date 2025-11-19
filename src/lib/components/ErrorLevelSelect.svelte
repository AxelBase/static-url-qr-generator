<script>
    export let value = 'M';
    export let onChange;

    const id = "ec-level-" + Math.random().toString(36).slice(2);

    function update(e) {
        onChange?.(e.target.value);
    }
</script>

<div class="mb-3">
    <label class="form-label fw-bold" for={id}>Error Correction Level</label>

    <select
        id={id}
        class="form-select"
        bind:value={value}
        on:change={update}
    >
        <option value="L">L – Lowest</option>
        <option value="M">M – Medium</option>
        <option value="Q">Q – Quartile</option>
        <option value="H">H – Highest</option>
    </select>
</div>
