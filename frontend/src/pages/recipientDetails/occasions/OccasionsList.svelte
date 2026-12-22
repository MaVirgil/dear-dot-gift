<script>
  import OccasionPill from "./OccasionPill.svelte";

  const { onSelect, occasions } = $props();
</script>

<div class="occasion-pills-container">
  {#if occasions.length === 0}
    <div class='empty-section'>
      <h3 class='empty-header'>No occasions yet</h3>
      <p class='empty-description'>Add an occasion to start writing down gift-ideas</p>
    </div>
  {/if}
  {#each occasions as occasion (occasion.id)}
    <OccasionPill {occasion} onClick={() => onSelect(occasion)}/>
  {/each}
</div>

<style>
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