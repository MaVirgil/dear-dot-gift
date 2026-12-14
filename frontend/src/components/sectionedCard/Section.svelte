<script>
  const { children } = $props();
</script>

<div class='section'>
  {@render children()}
</div>

<style>
  .section {
    padding: var(--gap-normal);
    display: flex;
    justify-content: space-between;
  }
</style>