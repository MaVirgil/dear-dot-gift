<script>
  import { toast } from "svelte-sonner";
  import { userData } from "../../../stores/userDataStore.js";
  import { mapErrors } from "../../../lib/mapErrors.js";
  import ErrorBox from "../../../components/ErrorBox.svelte";
  import Modal from "../../../components/Modal.svelte";
  import Button from "../../../components/Button.svelte";

  const { onCancel, onGoBack, onSuccess, toDelete} = $props();
  let isLoading = $state(false);
  let errorMessages = $state([]);

  async function handleDeleteOccasion() {
    isLoading = true;
    const toastId = toast.loading('Deleting...', { duration: Number.POSITIVE_INFINITY });

    const { data, error } = await userData.deleteOccasion(toDelete.id);

    errorMessages = [];
    if (error) {
      errorMessages = mapErrors(error);      
      toast.error('couldn\'t delete occasion', { id: toastId, duration: undefined });
      isLoading = false;
      return;
    }

    toast.success('Deleted', { id: toastId, duration: undefined });
    isLoading = false;
    onSuccess();
  }
</script>

<Modal onClose={onCancel} closable={!isLoading}>

  {#if errorMessages.length > 0}
    <ErrorBox {errorMessages}/>
  {/if}

  <div class="delete-confirmation">
    <h2>Are you sure you want to delete this occasion?</h2>
    <p class="delete-warning-description">
      This action cannot be undone
    </p>
    <div class="delete-confirmation-buttons">
      <Button
        disabled={isLoading}
        onPress={onGoBack}
      >
        Back
      </Button>
      <Button
        disabled={isLoading}
        variant='danger'
        onPress={handleDeleteOccasion}
      >
        {isLoading ? 'Deleting...' : 'Delete'}
      </Button>
    </div>
  </div>
</Modal>

<style>
  .delete-warning-description {
    color: var(--text-de-emph);
  }

  .delete-confirmation-buttons {
    display: flex;
    justify-content: space-between;
  }
</style>