<script>
  import { mapErrors } from "../../../lib/mapErrors.js";
  import { toast } from "svelte-sonner";
  import { userData } from "../../../stores/userDataStore.js";
  import Modal from "../../../components/Modal.svelte";
  import Button from "../../../components/Button.svelte";
  import DeleteConfirmation from "../../../components/DeleteConfirmation.svelte";

  const { onCancel, onSuccess, recipient } = $props();
  let errorMessages = $state([]);
  let isLoading = $state(false);

  async function handleDeleteRecipient() {
    isLoading = true;

    const toastId = toast.loading('Deleting...', { duration: Number.POSITIVE_INFINITY });
    const { data, error } = await userData.deleteRecipient(recipient.id);
    
    errorMessages = [];
    if (error) {
      errorMessages = mapErrors(error);
      toast.error('couldn\'t delete person', { id: toastId, duration: undefined });
      isLoading = false;
      return;
    }

    toast.success('Deleted', { id: toastId, duration: undefined });
    isLoading = false;
    onSuccess();
  }
</script>

<Modal onClose={onCancel} closable={!isLoading}>
  <DeleteConfirmation
    confirmationMessage={'Are you sure you want to delete this person?'}
    confirmationDescription={'this action will delete all gift-ideas and occasions for that person, and cannot be undone'}
    {errorMessages}
    onConfirm={handleDeleteRecipient}
    {onCancel}
    disabled={isLoading}
  />
</Modal>