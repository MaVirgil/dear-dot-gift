<script>
  const { variant = 'normal', children } = $props();
</script>

<div class="pill {variant}">
  <div class="pill-content">
    {@render children?.()}
  </div>
</div>

<style>
  .pill {
    background-color: var(--surface);
    border: 1px solid var(--surface-border);
    border-radius: 20px;
    padding: var(--gap-small) var(--gap-normal);
  }

  .pill.primary {
    background-color: var(--surface);
    border: 1px solid var(--primary-border);
    border-radius: 20px;
    padding: var(--gap-small) var(--gap-normal);
  }

  .pill-content {
    display: flex;
    align-items: center;
    gap: var(--gap-small);
  }

  .pill-content :global(svg) {
    display: block;
  }
</style>