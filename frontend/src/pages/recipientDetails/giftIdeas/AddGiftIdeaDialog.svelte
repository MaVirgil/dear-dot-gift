<script>
  import { toast } from "svelte-sonner";
  import Modal from "../../../components/Modal.svelte";
  import GiftIdeaForm from "./GiftIdeaForm.svelte";
  import { userData } from "../../../stores/userDataStore.js";
  import { mapErrors } from "../../../lib/mapErrors.js";

  const { onSuccess, onCancel, recipient } = $props();

  let isLoading = $state(false);
  let errorMessages = $state([]);

  async function handleSubmit(formData) {
    const toastId = toast.loading('adding idea...', { duration: Number.POSITIVE_INFINITY });
    isLoading = true;

    const name = formData.get('name');
    const note = formData.get('note');
    const occasionIds = formData.getAll('occasionIds') ?? [];

    const toInsert = {
      name,
      occasionIds,
    }

    if (note) {
      toInsert.note = note;
    }

    const { data, error } = await userData.addGiftIdea(
      toInsert,
      recipient.id
    );
    
    errorMessages = [];
    if (error) {
      errorMessages = mapErrors(error);
      toast.error('couldn\'t add gift idea', { id: toastId, duration: undefined });
      isLoading = false;
      return;
    }

    toast.success('Added gift idea', { id: toastId, duration: undefined });
    isLoading = false;
    onSuccess();
  }
</script>

<Modal onClose={onCancel} closable={!isLoading}>
  <GiftIdeaForm
    title='Add gift idea'
    {onCancel}
    onSubmit={handleSubmit}
    disabled={isLoading}
    occasions={recipient.occasions}
    errors={errorMessages}
  />
</Modal>
