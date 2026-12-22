<script>
  import { toast } from "svelte-sonner";
  import AddGiftIdeaForm from "./GiftIdeaForm.svelte";
  import Modal from "../../../components/Modal.svelte";
  import { userData } from "../../../stores/userDataStore.js";
  import { formatErrors } from "../../../lib/errorMapper.js";

  const { onSucces, onCancel, recipient } = $props();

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
      errorMessages = formatErrors(error);
      toast.error('Couldn\'nt add gift idea', { id: toastId, duration: undefined });
      isLoading = false;
      return;
    }

    toast.success('Added gift idea', { id: toastId, duration: undefined });
    isLoading = false;
    onSucces();
  }
</script>

<Modal onClose={onCancel}>
  <AddGiftIdeaForm
    title='Add gift idea'
    {onCancel}
    onSubmit={handleSubmit}
    disabled={isLoading}
    occasions={recipient.occasions}
    errors={errorMessages}
  />
</Modal>

<style>

</style>