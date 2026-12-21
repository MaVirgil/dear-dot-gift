<script>
  import Modal from "../../../../components/Modal.svelte";
  import { toast } from "svelte-sonner";
  import Pill from "../../../../components/Pill.svelte";
  import Button from "../../../../components/Button.svelte";
  import Section from "../../../../components/sectionedCard/Section.svelte";
  import SectionedCard from "../../../../components/sectionedCard/SectionedCard.svelte";
  import CheckIcon from "phosphor-svelte/lib/CheckIcon";
  import ArrowUDownLeftIcon from "phosphor-svelte/lib/ArrowUDownLeftIcon";
  import CalendarBlankIcon from "phosphor-svelte/lib/CalendarBlankIcon";
  import { userData } from "../../../../stores/userDataStore.js";
  import EditGiftIdeaForm from "./EditGiftIdeaForm.svelte";
  import ErrorBox from "../../../../components/ErrorBox.svelte";

  const { recipient, tab } = $props();
  let showEditModal = $state(false);
  let editIsLoading = $state(false);
  
  let showDeleteModal = $state(false);
  let deleteIsLoading = $state(false);

  let selectedIdea = $state(null);
  let errorMessages = $state([]);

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

  async function handleDelete() {
    if (deleteIsLoading) {
      return;
    }


    deleteIsLoading = true;
    const toastId = toast.loading('Deleting...', { duration: Number.POSITIVE_INFINITY });

    const { data, error } = await userData.deleteGiftIdea(selectedIdea.id);
    
    errorMessages = [];
    if (error) {
      if (error.description) {
        toast.error(error.description, { id: toastId, duration: undefined });
        errorMessages.push(error.description);
      } else {
        toast.error('Something went wrong, please try again later', { id: toastId, duration: undefined });
        errorMessages.push('Something went wrong. Please try again later');
      }

      deleteIsLoading = false;
      return;
    }

    toast.success('Deleted', { id: toastId, duration: undefined });
    deleteIsLoading = false;
    showDeleteModal = false;
  }

  async function handleEdit(formData) {
    if (editIsLoading) {
      return;
    }

    editIsLoading = true;
    const toastId = toast.loading(
      'Editing idea...', 
      { duration: Number.POSITIVE_INFINITY }
    );

    const name = formData.get('name');
    const note = formData.get('note');
    const occasionIds = formData.getAll('occasionIds') ?? [];
    const given = formData.get('given') === 'on';

    const toInsert = {
      name,
      occasionIds,
      given
    }

    if (note) {
      toInsert.note = note;
    }
    
    const { data, error } = await userData.editGiftIdea(
      toInsert,
      selectedIdea.id
    );

    errorMessages = [];
    if (error) {
      if (error.description) {
        toast.error(error.description, { id: toastId, duration: undefined });
        errorMessages.push(error.description);
      } else {
        toast.error('Something went wrong, please try again later', { id: toastId, duration: undefined });
        errorMessages.push('Something went wrong. Please try again later');
      }
      
      editIsLoading = false;
      return;
    }

    toast.success('Idea was edited', { id: toastId, duration: undefined });
    editIsLoading = false;
    showEditModal = false;
  }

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
              {#each giftIdea.forOccasions as forOccasion}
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
            disabled={editIsLoading} 
            onPress={() => {
              selectedIdea = giftIdea;
              showEditModal = true;
            }}>
            edit
          </Button>
        </div>
    </Section>
    {/each}
  {/if}
</SectionedCard>

{#if showEditModal}
  <Modal bind:showModal={showEditModal}>
    <EditGiftIdeaForm 
      title='Edit gift idea'
      occasions={recipient.occasions}
      giftIdea={selectedIdea}
      onDeleteClick={() => {
        showEditModal = false;
        showDeleteModal = true;
      }}
      onSubmit={handleEdit} 
      onCancel={() => {
        showEditModal = false;
        errorMessages = [];
      }}
      disabled={editIsLoading}
      errors={errorMessages}
    />
  </Modal>
{/if}

{#if showDeleteModal}
  <Modal bind:showModal={showDeleteModal}>
    {#if errorMessages.length > 0}
      <ErrorBox {errorMessages}/>
    {/if}
    <div class="delete-confirmation">
      <h2>Are you sure you want to delete this idea?</h2>
      <p class="delete-warning-description">
        This action cannot be undone
      </p>
      <div class="delete-confirmation-buttons">
        <Button
          disabled={deleteIsLoading}
          onPress={() => {
            showDeleteModal = false;
            showEditModal = true;
            errorMessages = [];
          }}
        >
          Cancel
        </Button>
        <Button
          disabled={deleteIsLoading}
          variant='danger'
          onPress={handleDelete}
        >
          {deleteIsLoading ? 'Deleting...' : 'Delete'}
        </Button>
      </div>
    </div>
  </Modal>
{/if}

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

    .delete-warning-description {
    color: var(--text-de-emph);
  }

  .delete-confirmation-buttons {
    display: flex;
    justify-content: space-between;
  }
</style>