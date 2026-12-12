<script>
  const { children } = $props();
</script>

<div class='page-container'>
  {@render children()}
</div>

<style>
  .page-container {
    width: 100%;
    max-width: 900px;
    min-height: 100vh;
    margin-inline: auto;
  }
</style>

