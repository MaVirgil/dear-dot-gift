<script>
  import Modal from "../../../components/Modal.svelte";
  import { toast } from "svelte-sonner";
  import Pill from "../../../components/Pill.svelte";
  import Button from "../../../components/Button.svelte";
  import Section from "../../../components/sectionedCard/Section.svelte";
  import SectionedCard from "../../../components/sectionedCard/SectionedCard.svelte";
  import CheckIcon from "phosphor-svelte/lib/CheckIcon";
  import ArrowUDownLeftIcon from "phosphor-svelte/lib/ArrowUDownLeftIcon";
  import CalendarBlankIcon from "phosphor-svelte/lib/CalendarBlankIcon";
  import { userData } from "../../../stores/userDataStore.js";
  import EditGiftIdeaForm from "./EditGiftIdeaForm.svelte";
  import ErrorBox from "../../../components/ErrorBox.svelte";

  const { recipient, tab, onEditPress } = $props();
  
  const { giftIdeas, occasions } = $derived.by(() => {
    const displayGiven = tab === 'given';

    const toDisplay = recipient.giftIdeas
      .filter(
        (idea) => idea.given === displayGiven
      ).map((idea) => {
        const forOccasions = recipient.occasions.filter((occasion) =>
          idea.occasionIds.includes(occasion.id)
        );

        return {
          ...idea,
          forOccasions,
        }
      });

    return { giftIdeas: toDisplay, occasions: recipient.occasions };
  });

</script>

<SectionedCard>
  {#if giftIdeas.length === 0}
    <Section>
      <div class='empty-section'>
        <h3 class='empty-header'>No {tab} gift ideas</h3>
        <p class='empty-description'>
          {
            tab === 'open'
            ? 'Add a new gift-idea to track'
            : 'Mark a gift idea as \'given\', and it will appear here'
          }
        </p>
      </div>
    </Section>
  {:else}
    {#each giftIdeas as giftIdea (giftIdea.id)}
      <Section>
        <div class="segment">
          <p class="name">{giftIdea.name}</p>
          {#if giftIdea.note}
            <p class="note">{giftIdea.note}</p>
          {/if}
          {#if giftIdea.forOccasions.length > 0}
            <div class="occasions-container">
              {#each giftIdea.forOccasions as forOccasion (forOccasion.id)}
                <Pill>
                  <CalendarBlankIcon weight="light" size={16}/>
                  <p class="occasion-name">{forOccasion.name}</p>
                </Pill>
              {/each}
            </div>
          {/if}
        </div>
        <div class="segment">
          <Button
            onPress={() => onEditPress(giftIdea)}>
            edit
          </Button>
        </div>
    </Section>
    {/each}
  {/if}
</SectionedCard>


<style>
  .segment {
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: var(--gap-small);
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

  .occasions-container {
    display: flex;
    flex-wrap: wrap;
    gap: var(--gap-small);
  }

  .name, .note, .occasion-name {
    margin: 0;
    padding: 0;
  }

  .note, .occasion-name {
    color: var(--text-de-emph);
    font-size: smaller;
  }

  .occasion-name {
    font-size: small;
  }
</style>