<script>
  import { toast } from 'svelte-sonner';
  import { link } from 'svelte-routing';
  import { navigate } from 'svelte-routing';
  import ArrowUUpLeft from 'phosphor-svelte/lib/ArrowUUpLeftIcon';
  import ArrowLeftIcon from 'phosphor-svelte/lib/ArrowLeftIcon'
  import Button from '../../../../components/Button.svelte';
  import Modal from '../../../../components/Modal.svelte';
  import EditRecipientForm from './EditRecipientForm.svelte';
  import { userData } from '../../../../stores/userDataStore.js';

  const { recipient } = $props();
  let showEditModal = $state(false);
  let editIsLoading = $state(false);
  let showDeleteModal = $state(false);
  let deleteIsLoading = $state(false);

  async function handleEditSubmit(formData) {
    if (editIsLoading) {
      return;
    }

    editIsLoading = true;
    const toastId = toast.loading('Submitting', { duration: Number.POSITIVE_INFINITY });

    const formName = formData.get('name');
    const { data, error } = await userData.editRecipient(formName, recipient.id);

    if (error) {
      console.log('an error ocurred:', error);
      toast.error('An error occured, please try again later', { id: toastId, duration: undefined });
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

    if (error) {
      console.log('an error ocurred:', error);
      toast.error('An error occured, please try again later', { id: toastId, duration: undefined });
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

<!-- TODO: move these modals to own components? -->
<Modal bind:showModal={showEditModal}>
  <EditRecipientForm
    title='Edit' 
    initialValue={recipient.name}
    onSubmit={handleEditSubmit}
    onCancel={
      () => showEditModal = false
    }
    disabled={editIsLoading}
    />
</Modal>

<Modal bind:showModal={showDeleteModal}>
  <div class="delete-confirmation">
    <h2>Are you sure you want to delete this recipient?</h2>
    <p class="delete-warning-description">
      this action will delete all gift-ideas and occasions, and cannot be undone
    </p>
    <div class="delete-confirmation-buttons">
      <Button onPress={() => showDeleteModal = false} disabled={deleteIsLoading}>Cancel</Button>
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