<script>
  import { toast } from "svelte-sonner";
  import { userData } from "../../../stores/userDataStore.js";
  import { mapErrors } from "../../../lib/mapErrors.js";
  import Modal from "../../../components/Modal.svelte";
  import EditRecipientForm from "./EditRecipientForm.svelte";

  const { onSuccess, onCancel, recipient } = $props();
  let errorMessages = $state([]);
  let isLoading = $state(false);

  async function handleSubmit(formData) {
    isLoading = true;
    const toastId = toast.loading('Submitting', { duration: Number.POSITIVE_INFINITY });
    
    const formName = formData.get('name');
    const { data, error } = await userData.editRecipient(formName, recipient.id);
    
    errorMessages = [];
    if (error) {
      errorMessages = mapErrors(error);
      toast.error('couldn\'t edit person', { id: toastId, duration: undefined });
      isLoading = false;
      return;
    }

    toast.success('Person edited', { id: toastId, duration: undefined });
    isLoading = false;
    onSuccess();
  }
</script>

<Modal onClose={onCancel} closable={!isLoading}>
  <EditRecipientForm
    title='Edit' 
    initialValue={recipient.name}
    onSubmit={handleSubmit}
    onCancel={onCancel}
    disabled={isLoading}
    errors={errorMessages}
    />
</Modal>
