<script>
  import { toast } from "svelte-sonner";
  import { userData } from "../../../stores/userDataStore.js";
  import { mapErrors } from "../../../lib/mapErrors.js";
  import Modal from "../../../components/Modal.svelte";
  import EditOccasionForm from "./EditOccasionForm.svelte";

  const { onCancel, onSuccess, onDeleteClick, toEdit } = $props();
  let errorMessages = $state([]);
  let isLoading = $state(false);


  async function handleEditOccasion(formData) {
    isLoading = true;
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
      toEdit.id,
    )

    errorMessages = [];
    if (error) {
      errorMessages = mapErrors(error);
      toast.error('couldn\'t edit occasion', { id: toastId, duration: undefined });
      isLoading = false;
      return;
    }

    toast.success('edited', { id: toastId, duration: undefined });
    isLoading = false;
    onSuccess();
  }
</script>

<Modal onClose={onCancel} closable={!isLoading}>
  <EditOccasionForm
    occasion={toEdit}
    title='Edit occasion'
    {onDeleteClick}
    onSubmit={handleEditOccasion} 
    {onCancel}
    disabled={isLoading}
    errors={errorMessages}
  />
</Modal>
