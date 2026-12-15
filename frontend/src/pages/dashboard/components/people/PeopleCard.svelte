<script>
  import Section from "../../../../components/sectionedCard/Section.svelte";
  import SectionedCard from "../../../../components/sectionedCard/SectionedCard.svelte";
  import CaretRightIcon from "phosphor-svelte/lib/CaretRightIcon";

  const { recipients } = $props();
</script>

<SectionedCard>
{#if recipients.length === 0}
  <Section>
    <div class='empty-section'>
      <h3 class='empty-header'>No recipients yet</h3>
      <p class='empty-description'>Add a person you want to give thoughtful gifts to</p>
    </div>
  </Section>
{:else}
  {#each recipients as recipient (recipient.id)}
    <Section href='/dashboard/recipients/{recipient.id}'>
      <div class="segment">
        <p class="name">{recipient.name}</p>
      </div>
      <div class="segment">
        <p class="gift-ideas">{recipient.giftIdeas.length} ideas</p>
        <CaretRightIcon />
      </div>
    </Section>
  {/each}
{/if}
</SectionedCard>

<style>
  .segment {
    display: flex;
    align-items: center;
    gap: var(--gap-normal);
  }

  p {
    margin: 0;
  }

  .gift-ideas, .empty-description {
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