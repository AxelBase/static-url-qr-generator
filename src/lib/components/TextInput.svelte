<script>
    export let value = '';
    export let onInputChange;

    const id = "textinput-" + Math.random().toString(36).slice(2);

    function update(e) {
        onInputChange?.(e.target.value);
    }
</script>

<div class="mb-3">
    <label class="form-label fw-bold" for={id}>Enter URL or Text</label>

    <textarea
        id={id}
        class="form-control"
        rows="3"
        bind:value={value}
        on:input={update}
        placeholder="https://example.com"
    ></textarea>
</div>
