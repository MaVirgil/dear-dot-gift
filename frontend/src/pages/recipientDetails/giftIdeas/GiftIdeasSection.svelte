<script>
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
</script>

<GiftIdeasHeader
  {currentTab}
  onChangeTab={(tab) => currentTab = tab}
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
