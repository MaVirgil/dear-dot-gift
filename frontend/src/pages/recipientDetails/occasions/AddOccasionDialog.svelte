<script>
  import { toast } from "svelte-sonner";
  import { userData } from "../../../stores/userDataStore.js";
  import { mapErrors } from "../../../lib/mapErrors.js";
  import Modal from "../../../components/Modal.svelte";
  import AddOccasionForm from "./AddOccasionForm.svelte";

  const { onCancel, onSuccess, recipientId } = $props();
  let isLoading = $state(false);
  let errorMessages = $state([]);

  async function handleAddOccasion(formData) {
    isLoading = true;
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
      recipientId,
    );

    errorMessages = [];
    if (error) {
      errorMessages = mapErrors(error);
      toast.error('couldn\'t add occasion', { id: toastId, duration: undefined });
      isLoading = false;
      return;
    }

    isLoading = false;
    toast.success('added', { id: toastId, duration: undefined });
    onSuccess();
  }

</script>

<Modal onClose={onCancel} closable={!isLoading}>
  <AddOccasionForm
    title='Add occasion'
    onSubmit={handleAddOccasion} 
    {onCancel}
    disabled={isLoading}
    errors={errorMessages}
  />
</Modal>
