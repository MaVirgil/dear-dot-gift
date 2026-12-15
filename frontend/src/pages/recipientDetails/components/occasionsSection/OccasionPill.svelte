<script>
  import CalendarBlankIcon from "phosphor-svelte/lib/CalendarBlankIcon";
  import ArrowsClockwiseIcon from "phosphor-svelte/lib/ArrowsClockwiseIcon";
  const { occasion } = $props();

  const date = $derived(new Date(occasion.date).toLocaleString('en-GB', {
    month: 'short',
    day: '2-digit',
  }));
</script>

<div class="pill">
  <div class="pill-content">
    <CalendarBlankIcon weight="light"/>
    <div class="description-container">
      <p class="description-name">{occasion.name}</p>
      <p class="description-date">{date}</p>
      {#if occasion.recurring}
        <ArrowsClockwiseIcon weight='light'/>
      {/if}
    </div>
  </div>
</div>

<style>
  .pill {
    background-color: var(--surface);
    border: 1px solid var(--surface-border);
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

  .description-container {
    display: flex;
    align-items: center;
    gap: var(--gap-small);
  }

  p {
    margin: 0;
    padding: 0;
  }

  .description-date {
    color: var(--text-de-emph);
    font-size: smaller;
  }
</style>