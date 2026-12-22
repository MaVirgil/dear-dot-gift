<script>
  import { toast } from "svelte-sonner";
  import { userData } from "../../../stores/userDataStore.js";
  import { mapErrors } from "../../../lib/mapErrors.js";
  import Modal from "../../../components/Modal.svelte";
  import DeleteConfirmation from "../../../components/DeleteConfirmation.svelte";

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
  <DeleteConfirmation
    confirmationMessage={'Are you sure you want to delete this occasion?'}
    confirmationDescription={'This action cannot be undone'}
    {errorMessages}
    onConfirm={handleDeleteOccasion}
    onCancel={onGoBack}
    disabled={isLoading}
  />
</Modal>
