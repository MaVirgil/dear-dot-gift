<script>
  import WarningIcon from 'phosphor-svelte/lib/WarningIcon';

  const { errorMessages } = $props();
</script>

<div class="error-container">
  {#each errorMessages as error}
  <div class="error">
    <WarningIcon weight='bold'/>
    <p>{error}</p>
  </div>
  {/each}
</div>

<style>
  .error-container {
    display: flex;
    flex-direction: column;
    gap: var(--gap-normal);
    margin-bottom: var(--gap-small);
    border-radius: 4px;
    background-color: var(--danger);
    padding: var(--gap-normal) var(--gap-normal);
  }

  .error {
    display: flex;
    margin: 0;
    padding: 0;
    gap: var(--gap-small);
    p {
      margin: 0;
      color: var(--text);
      font-size: var(--font-size-aside);
    }
  }
</style>