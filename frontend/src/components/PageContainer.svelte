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
    padding-inline: var(--gap-normal);
    box-sizing: border-box;
    background-color: aqua;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
</style>

