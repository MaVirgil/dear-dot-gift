<script>
  import { toast } from 'svelte-sonner';
  import { link } from 'svelte-routing';
  import ArrowUUpLeft from 'phosphor-svelte/lib/ArrowUUpLeftIcon';
  import ArrowLeftIcon from 'phosphor-svelte/lib/ArrowLeftIcon'
  import Button from '../../../../components/Button.svelte';
  import Modal from '../../../../components/Modal.svelte';
  import EditRecipientForm from './EditRecipientForm.svelte';
  import { userData } from '../../../../stores/userDataStore.js';

  const { recipient } = $props();
  let showModal = $state(false);
  let submitIsLoading = $state(false);

  async function handleEditSubmit(formData) {
    if (submitIsLoading) {
      return;
    }

    submitIsLoading = true;
    const toastId = toast.loading('Submitting', { duration: Number.POSITIVE_INFINITY });

    const formName = formData.get('name');
    const { data, error } = await userData.editRecipient(formName, recipient.id);

    if (error) {
      console.log('an error ocurred:', error);
      toast.error('An error occured, please try again later', { id: toastId, duration: undefined });
      submitIsLoading = false;
      return;
    }

    toast.success('Person edited', { id: toastId, duration: undefined });
    submitIsLoading = false;
    showModal = false;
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
      <Button variant='danger'>Delete</Button>
      <Button onPress={() => showModal = true}>Edit</Button>
    </div>
  </div>
</div>

<Modal bind:showModal class="edit-recipient-modal">
  <EditRecipientForm
    title='Edit' 
    initialValue={recipient.name}
    onSubmit={handleEditSubmit}
    onCancel={
      () => showModal = false
    }
    disabled={submitIsLoading}
    />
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
</style>