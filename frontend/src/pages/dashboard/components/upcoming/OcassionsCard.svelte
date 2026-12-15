<script>
  import { link } from "svelte-routing";
  import SectionedCard from "../../../../components/sectionedCard/SectionedCard.svelte";
  import Section from "../../../../components/sectionedCard/Section.svelte";
  import CaretRightIcon from "phosphor-svelte/lib/CaretRightIcon";

  const { upcomingOccasions } = $props();
</script>

<SectionedCard>
{#if upcomingOccasions.length === 0}
  <Section>
    <div class='empty-section'>
      <h3 class='empty-header'>No upcoming occasions</h3>
      <p class='empty-description'>When an occasion is upcoming, it will show up here</p>
    </div>
  </Section>
{:else}
  {#each upcomingOccasions as occasion (occasion.id)}
    <Section href='/dashboard/recipients/{occasion.recipient.id}'>
      <div class='segment'>
        <div class='section-date'>
          <p class='day'>{occasion.nextDate.getDate()}</p>
          <p class='month'>{
              occasion.nextDate
                .toLocaleDateString('en-GB', {month: 'short'})
                .toUpperCase()
          }</p>
        </div>
        <div class="section-data">
          <p class='name'>{occasion.recipient.name}</p>
          <p class='occasion'>{occasion.name}</p>
        </div>
      </div>
      <div class='segment'>
        <p class='days-remaining'>{
          occasion.daysUntil === 0
            ? 'today' 
            : occasion.daysUntil + ' days remaining'
        }</p>
        <CaretRightIcon />
      </div>
    </Section>
  {/each}
{/if}
</SectionedCard>

<style>
  .segment {
    display: flex;
    gap: var(--gap-normal);
    align-items: center;
    text-align: center;
  }

  .section-date, .section-data {
    display: flex;
    flex-direction: column;
    justify-content: center;
  }

  .section-data {
    gap: var(--gap-small);
  }

  p {
    margin: 0;
  }

  .name {
    font-weight: bold;
    text-align: left;
  }

  .month, .occasion, .days-remaining, .empty-description {
    color: var(--text-de-emph);
    font-size: var(--font-size-aside);
  }

  .occasion {
    text-align: left;
  }

  .days-remaining {
    text-align: right;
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