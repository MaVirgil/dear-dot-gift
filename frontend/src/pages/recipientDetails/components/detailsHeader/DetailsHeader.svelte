<script>
  import { toast } from 'svelte-sonner';
  import { navigate, link } from 'svelte-routing';
  import ArrowLeftIcon from 'phosphor-svelte/lib/ArrowLeftIcon'
  import Button from '../../../../components/Button.svelte';
  import Modal from '../../../../components/Modal.svelte';
  import EditRecipientForm from './EditRecipientForm.svelte';
  import ErrorMessage from '../../../../components/ErrorBox.svelte';
  import { userData } from '../../../../stores/userDataStore.js';
  import ErrorBox from '../../../../components/ErrorBox.svelte';

  const { recipient } = $props();
  let showEditModal = $state(false);
  let editIsLoading = $state(false);
  let showDeleteModal = $state(false);
  let deleteIsLoading = $state(false);
  let errorMessages = $state([]);

  async function handleEditSubmit(formData) {
    if (editIsLoading) {
      return;
    }

    editIsLoading = true;
    const toastId = toast.loading('Submitting', { duration: Number.POSITIVE_INFINITY });
    
    const formName = formData.get('name');
    const { data, error } = await userData.editRecipient(formName, recipient.id);
    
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

    toast.success('Person edited', { id: toastId, duration: undefined });
    editIsLoading = false;
    showEditModal = false;
  }

  async function handleDeletePress() {
    if (deleteIsLoading) {
      return;
    }

    deleteIsLoading = true;
    const toastId = toast.loading('Deleting...', { duration: Number.POSITIVE_INFINITY });
    
    const { data, error } = await userData.deleteRecipient(recipient.id);
    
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
    navigate('/dashboard', { replace: true });
  }

</script>

<div class="container">
  <div class="back-container">
    <a class='back-anchor' href='/dashboard' use:link>
      <span class='back-icon'>
        <ArrowLeftIcon weight='light' />
      </span>
      <span class="back-text">Back</span>
    </a>
  </div>
  <div class="person-container">
    <h2>{recipient.name}</h2>
    <div class="options-container">
      <Button
        variant='danger' 
        onPress={
          () => showDeleteModal = true
        }
      >
        Delete
      </Button>
      <Button onPress={() => showEditModal = true}>Edit</Button>
    </div>
  </div>
</div>

{#if showEditModal}
  <Modal bind:showModal={showEditModal}>
    <EditRecipientForm
      title='Edit' 
      initialValue={recipient.name}
      onSubmit={handleEditSubmit}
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
      <h2>Are you sure you want to delete this recipient?</h2>
      <p class="delete-warning-description">
        this action will delete all gift-ideas and occasions, and cannot be undone
      </p>
      <div class="delete-confirmation-buttons">
        <Button onPress={() => {
          errorMessages = [];
          showDeleteModal = false
        }} 
        disabled={deleteIsLoading}>
          Cancel
        </Button>
        <Button
          variant='danger' 
          onPress={handleDeletePress}
          disabled={deleteIsLoading}
        >
          {deleteIsLoading ? 'Confirming...' : 'Confirm'}
        </Button>
      </div>
    </div>
  </Modal>
{/if}

<style>
  .container {
    max-width: 800px;
    width: 100%;
    display: flex;
    flex-direction: column;
    margin: 0;
    margin-top: var(--gap-large);
    padding: 0;
  }

  .back-container {
    display: flex;
    width: 100%;
    justify-content: flex-start;
  }

  .back-anchor {
    color: var(--text-de-emph);
    font-weight: normal;
    display: inline-flex;
    align-items: center;
    gap: var(--gap-tiny);
  }

  .back-icon :global(svg) {
    display: block;
  }

  .person-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .options-container {
    display: flex;
    justify-content: space-between;
    margin: 0;
    padding: 0;
    gap: var(--gap-small);
  }

  .delete-warning-description {
    color: var(--text-de-emph);
  }

  .delete-confirmation-buttons {
    display: flex;
    justify-content: space-between;
  }
</style>