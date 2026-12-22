<script>
  import { toast } from "svelte-sonner";
  import EditGiftIdeaForm from "./EditGiftIdeaForm.svelte";
  import Modal from "../../../components/Modal.svelte";
  import { userData } from "../../../stores/userDataStore.js";
  import { formatErrors } from "../../../lib/errorMapper.js";

  const { onSucces, onDeleteClick, onCancel, recipient, toEdit } = $props();

  let isLoading = $state(false);
  let errorMessages = $state([]);

 async function handleEdit(formData) {
    isLoading = true;

    const toastId = toast.loading(
      'Editing idea...', 
      { duration: Number.POSITIVE_INFINITY }
    );

    const name = formData.get('name');
    const note = formData.get('note');
    const occasionIds = formData.getAll('occasionIds') ?? [];
    const given = formData.get('given') === 'on';

    const toInsert = {
      name,
      occasionIds,
      given
    }

    if (note) {
      toInsert.note = note;
    }
    
    const { data, error } = await userData.editGiftIdea(
      toInsert,
      toEdit.id
    );

    errorMessages = [];
    if (error) {
      errorMessages = formatErrors(error);
      toast.error('Couldn\'nt edit gift idea', { id: toastId, duration: undefined });
      isLoading = false;
      return;
    }

    toast.success('Idea was edited', { id: toastId, duration: undefined });
    isLoading = false;
    onSucces();
  }
</script>

<Modal onClose={onCancel}>
  <EditGiftIdeaForm 
    title='Edit gift idea'
    occasions={recipient.occasions}
    giftIdea={toEdit}
    onDeleteClick={() => {
      onCancel();
      onDeleteClick();
    }}
    onSubmit={handleEdit}
    onCancel={onCancel}
    disabled={isLoading}
    errors={errorMessages}
  />
</Modal>

<style>

</style>