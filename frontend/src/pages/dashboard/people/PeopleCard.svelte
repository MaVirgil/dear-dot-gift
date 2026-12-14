<script>
  import Section from "../../../components/sectionedCard/Section.svelte";
  import SectionedCard from "../../../components/sectionedCard/SectionedCard.svelte";
  import CaretRightIcon from "phosphor-svelte/lib/CaretRightIcon";

  const { recipients } = $props();

</script>

<SectionedCard>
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

  .gift-ideas {
    color: var(--text-de-emph);
    font-size: var(--font-size-aside);
  }
  
</style>