<script>
  const { children } = $props();
</script>

<div class="section">
  {@render children()}
</div>

<style>
  .section {
    display: flex;
    justify-content: space-between;
    padding: var(--gap-normal);
  }
</style>