<script>
  import { userData } from "../../../stores/userDataStore.js";
  import { toast } from "svelte-sonner";
  import { mapErrors } from "../../../lib/mapErrors.js";
  import Modal from "../../../components/Modal.svelte";
  import AddRecipientForm from "./AddRecipientForm.svelte";

  const { onCancel, onSucces, } = $props();
  let isLoading = $state(false);
  let errorMessages = $state([]);

  async function handleAddPerson(formData) {
    isLoading = true;
    const toastId = toast.loading('Adding person...', { duration: Number.POSITIVE_INFINITY });

    const name = formData.get('name');
    const { data, error } = await userData.addRecipient(name);
    
    errorMessages = [];
    if (error) {
      errorMessages = mapErrors(error);
      toast.error('couldn\'t add person', { id: toastId, duration: undefined });
      isLoading = false;
      return;
    }

    toast.success('Person added', { id: toastId, duration: undefined });
    isLoading = false;
    onSucces();
  }
</script>

<Modal onClose={onCancel} closable={!isLoading}>
  <div class="person-form-container">
    <AddRecipientForm
      title='Add Person'
      onCancel={onCancel}
      onSubmit={handleAddPerson}
      disabled={isLoading}
      errors={errorMessages}
    />
  </div>
</Modal>
