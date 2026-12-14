<script>
  const { children } = $props();
</script>

<div class='sections'>
  {@render children?.()}
</div>

<style>
  .sections {
    background-color: var(--surface);
    border-radius: var(--rounding);
    max-width: 800px;
    width: 100%;
  }

  .sections :global(.section + .section) {
    border-top: 1px solid var(--surface-border);
  }
</style>