<script>
  import { toast } from "svelte-sonner";
  import { userData } from "../../../stores/userDataStore.js";
  import { formatErrors } from "../../../lib/errorMapper.js";
  import GiftIdeasHeader from "./GiftIdeasHeader.svelte";
  import AddGiftIdeaDialog from "./AddGiftIdeaDialog.svelte";
  import EditGiftIdeaDialog from "./EditGiftIdeaDialog.svelte";
  import GiftIdeasList from "./GiftIdeasList.svelte";
  import DeleteGiftIdeaDialog from "./DeleteGiftIdeaDialog.svelte";

  const { recipient } = $props();

  let currentTab = $state('open');
  let showAddDialog = $state(false);
  let showEditDialog = $state(false);
  let showDeleteDialog = $state(false);
  let selectedIdea = $state(null);
/******************
 * CRUD FUNCTIONS *
 ******************/

  let isDeleteLoading = $state(false);
  async function handleDelete() {
    isDeleteLoading = true;
    const toastId = toast.loading('Deleting...', { duration: Number.POSITIVE_INFINITY });

    const { data, error } = await userData.deleteGiftIdea(selectedIdea.id);
    
    errorMessages = [];
    if (error) {
      if (error.description) {
        toast.error(error.description, { id: toastId, duration: undefined });
        errorMessages.push(error.description);
      } else {
        toast.error('Something went wrong, please try again later', { id: toastId, duration: undefined });
        errorMessages.push('Something went wrong. Please try again later');
      }

      isDeleteLoading = false;
      return;
    }

    toast.success('Deleted', { id: toastId, duration: undefined });
    isDeleteLoading = false;
  }
</script>

<GiftIdeasHeader 
  bind:currentTab 
  onAddPress={() => showAddDialog = true}
/>

<GiftIdeasList 
  {recipient}
  tab={currentTab}
  onEditPress={(giftIdea) => {
    selectedIdea = giftIdea;
    showEditDialog = true;
  }}

/>

{#if showAddDialog}
  <AddGiftIdeaDialog
    {recipient}
    onSucces={() => showAddDialog = false}
    onCancel={() => showAddDialog = false}

  />
{/if}

{#if showEditDialog}
  <EditGiftIdeaDialog 
    {recipient}
    onSucces={() => showEditDialog = false}
    onCancel={() => showEditDialog = false}
    onDeleteClick={() => showDeleteDialog = true}
    toEdit = {selectedIdea}
  />
{/if}

{#if showDeleteDialog}
  <DeleteGiftIdeaDialog 
    onSucces={() => showDeleteDialog = false}
    onCancel={() => showDeleteDialog = false}
    onGoBack={() => {
      showDeleteDialog = false;
      showEditDialog = true;
    }}
    selectedIdea={selectedIdea}
  />
{/if}
