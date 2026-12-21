<script>
  import { toast } from 'svelte-sonner';
  import Modal from "../../../../components/Modal.svelte";
  import Button from "../../../../components/Button.svelte";
  import OccasionPill from "./OccasionPill.svelte";
  import AddOccasionForm from "./AddOccasionForm.svelte";
  import EditOccasionForm from './EditOccasionForm.svelte';
  import { userData } from '../../../../stores/userDataStore.js';

  const { recipient } = $props();
  const occasions = $derived(recipient.occasions);

  // TODO: extract functionality from this component - way too large

  let showAddOccasionModal = $state(false);
  let addOccasionIsLoading = $state(false);

  let showEditOccasionModal = $state(false);
  let editOccasionIsLoading = $state(false);

  let showDeleteOccasionModal = $state(false);
  let deleteOccasionIsLoading = $state(false);

  let selectedOccasion = $state(null);
  let errorMessages = $state([]);

  async function handleAddOccasion(formData) {
    if (addOccasionIsLoading) {
      return;
    }

    addOccasionIsLoading = true;
    const toastId = toast.loading('Adding occasion...', { duration: Number.POSITIVE_INFINITY });

    const name = formData.get('name');
    const date = formData.get('date');
    const recurring = formData.get('recurring') === 'on';

    const { data, error } = await userData.addOccasion(
      {
        name,
        date,
        recurring,
      },
      recipient.id,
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

      addOccasionIsLoading = false;
      return;
    }

    addOccasionIsLoading = false;
    toast.success('Occasion added', { id: toastId, duration: undefined });
    showAddOccasionModal = false;
  }

  async function handleEditOccasion(formData) {
    if (editOccasionIsLoading) {
      return;
    }

    editOccasionIsLoading = true;
    const toastId = toast.loading('Saving occasion...', { duration: Number.POSITIVE_INFINITY });

    const name = formData.get('name');
    const date = formData.get('date');
    const recurring = formData.get('recurring') === 'on';

    const { data, error } = await userData.editOccasion(
      {
        name,
        date,
        recurring,
      },
      selectedOccasion.id,
    )

    errorMessages = [];
    if (error) {
      if (error.description) {
        toast.error(error.description, { id: toastId, duration: undefined });
        errorMessages.push(error.description);
      } else {
        toast.error('Something went wrong, please try again later', { id: toastId, duration: undefined });
        errorMessages.push('Something went wrong. Please try again later');
      }

      editOccasionIsLoading = false;
      return;
    }

    toast.success('edited Occasion', { id: toastId, duration: undefined });
    editOccasionIsLoading = false;
    showEditOccasionModal = false;
  }

  async function handleDeleteOccasion() {
    if (deleteOccasionIsLoading) {
      return;
    }
    deleteOccasionIsLoading = true;
    const toastId = toast.loading('Deleting...', { duration: Number.POSITIVE_INFINITY });

    const { data, error } = await userData.deleteOccasion(selectedOccasion.id);

    if (error) {
      if (error.description) {
        toast.error(error.description, { id: toastId, duration: undefined });
        errorMessages.push(error.description);
      } else {
        toast.error('Something went wrong, please try again later', { id: toastId, duration: undefined });
        errorMessages.push('Something went wrong. Please try again later');
      }
      
      deleteOccasionIsLoading = false;
      return;
    }

    toast.success('Deleted', { id: toastId, duration: undefined });
    deleteOccasionIsLoading = false;
    showDeleteOccasionModal = false;
  }
</script>

<div class="occasions-container">
  <div class="occasions-header-container">
    <h3 class="occasions-header">Occasions</h3>
    <Button variant='minimal' onPress={() => showAddOccasionModal = true}>+ Add Occasion</Button>
  </div>
  <div class="occasion-pills-container">
    {#if occasions.length === 0}
      <div class='empty-section'>
        <h3 class='empty-header'>No occasions yet</h3>
        <p class='empty-description'>Add an occasion to start writing down gift-ideas</p>
      </div>
    {/if}
    {#each occasions as occasion (occasion.id)}
      <OccasionPill {occasion} onClick={() => {
        selectedOccasion = occasion;
        showEditOccasionModal = true;
      }}/>
    {/each}
  </div>
</div>

{#if showAddOccasionModal}
  <Modal bind:showModal={showAddOccasionModal}>
    <AddOccasionForm
      title='Add occasion'
      onSubmit={handleAddOccasion} 
      onCancel={() => {
        showAddOccasionModal = false;
        errorMessages = [];
      }}
      disabled={addOccasionIsLoading}
      errors={errorMessages}
    />
  </Modal>
{/if}

{#if showEditOccasionModal}
  <Modal bind:showModal={showEditOccasionModal}>
    <EditOccasionForm
      occasion={selectedOccasion}
      title='Edit occasion'
      onDeleteClick={() => {
        showEditOccasionModal = false;
        showDeleteOccasionModal = true;
      }}
      onSubmit={handleEditOccasion} 
      onCancel={() => {
        showEditOccasionModal = false;
        errorMessages = [];
      }}
      disabled={editOccasionIsLoading}
      errors={errorMessages}
    />
  </Modal>
{/if}


{#if showDeleteOccasionModal}
  <Modal bind:showModal={showDeleteOccasionModal}>
    <div class="delete-confirmation">
      <h2>Are you sure you want to delete this occasion?</h2>
      <p class="delete-warning-description">
        This action cannot be undone
      </p>
      <div class="delete-confirmation-buttons">
        <Button
          disabled={deleteOccasionIsLoading}
          onPress={() => {
            showDeleteOccasionModal = false;
            showEditOccasionModal = true;
            errorMessages = [];
          }}
        >
          Cancel
        </Button>
        <Button
          disabled={deleteOccasionIsLoading}
          variant='danger'
          onPress={handleDeleteOccasion}
        >
          {deleteOccasionIsLoading ? 'Deleting...' : 'Delete'}
        </Button>
      </div>
    </div>
  </Modal>
{/if}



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

  .delete-warning-description {
    color: var(--text-de-emph);
  }

  .delete-confirmation-buttons {
    display: flex;
    justify-content: space-between;
  }
</style>