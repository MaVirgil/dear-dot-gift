<script>
  import Button from "../../../../components/Button.svelte";
  import OccasionPill from "./OccasionPill.svelte";

  const { occasions } = $props();
</script>

<div class="occasions-container">
  <div class="occasions-header-container">
    <h3 class="occasions-header">Occasions</h3>
    <Button variant='minimal'>+ Add Occasion</Button>
  </div>
  <div class="occasion-pills-container">
    {#if occasions.length === 0}
      <div class='empty-section'>
        <h3 class='empty-header'>No occasions yet</h3>
        <p class='empty-description'>Add an occasion to start writing down gift-ideas</p>
      </div>
    {/if}
    {#each occasions as occasion (occasion.id)}
      <OccasionPill {occasion}/>
    {/each}
  </div>
</div>

<style>
  .occasions-container {
    margin: 0;
    padding: 0;
    margin-top: var(--gap-large);
    max-width: 800px;
    width: 100%;
    display: flex;
    flex-direction: column;
  }

  .occasions-header-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .occasions-header {
    margin: 0;
  }

  .occasion-pills-container {
    margin-top: var(--gap-normal);
    display: flex;
    gap: var(--gap-normal);
    flex-wrap: wrap;
  }

  .empty-description {
    color: var(--text-de-emph);
    font-size: var(--font-size-aside);
  }

  .empty-section {
    width: 100%;
    text-align: center;
  }
  
  .empty-header {
    margin: 0;
    margin-bottom: var(--gap-small);
  }
</style>