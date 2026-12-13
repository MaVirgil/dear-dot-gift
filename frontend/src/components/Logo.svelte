<script>
  const { size = 'small' } = $props();
</script>

<div class='logo-container {size}'>
  <p class='logo-main'>Dear<span class='logo-dots'>...</span></p>
</div>

<style>
  .logo-container {
    font-size: 32px;
    margin: 0;
    padding: 0;
  }
  
  .logo-container.large {
    font-size: 64px;
  }
  
  .logo-main {
    color: var(--text);
    margin: 0;
    padding: 0;
    font-size: 1em;
    font-family: var(--logo-font);
  }

  .logo-dots {
    color: var(--primary);
  }
</style>