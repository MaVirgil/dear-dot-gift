<script>
  import Pill from "../../../components/Pill.svelte";
  import CalendarBlankIcon from "phosphor-svelte/lib/CalendarBlankIcon";
  import ArrowsClockwiseIcon from "phosphor-svelte/lib/ArrowsClockwiseIcon";
  const { occasion, onClick } = $props();

  const date = $derived(new Date(occasion.date).toLocaleString('en-GB', {
    month: 'short',
    day: '2-digit',
  }));
</script>

<!-- TODO: make into a global 'Clickable' component -->
<button class="pill-wrapper-button" onclick={onClick}>
  <Pill variant='primary'>
    <CalendarBlankIcon weight="light"/>
    <div class="description-container">
      <p class="description-name">{occasion.name}</p>
      <p class="description-date">{date}</p>
      {#if occasion.recurring}
        <ArrowsClockwiseIcon weight='light'/>
      {/if}
    </div>
  </Pill>
</button>

<style>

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

  .pill-wrapper-button {
    cursor: pointer;
    background-color: unset;
    border: unset;
    padding: unset;
    margin: unset;
    font: inherit;
    color: inherit;
    text-align: inherit;
    border-radius: 20px;
  }
</style>