<script>
  import GiftIdeasHeader from "./GiftIdeasHeader.svelte";
  import AddGiftIdeaDialog from "./AddGiftIdeaDialog.svelte";
  import EditGiftIdeaDialog from "./EditGiftIdeaDialog.svelte";
  import GiftIdeasList from "./GiftIdeasList.svelte";
  import DeleteGiftIdeaDialog from "./DeleteGiftIdeaDialog.svelte";

  const { recipient } = $props();

  let currentTab = $state('open');
  let openDialog = $state(null);
  let selectedIdea = $state(null);
</script>

<GiftIdeasHeader
  {currentTab}
  onChangeTab={(tab) => currentTab = tab}
  onAddPress={() => openDialog = 'add'}
/>

<GiftIdeasList 
  {recipient}
  tab={currentTab}
  onEditPress={(giftIdea) => {
    selectedIdea = giftIdea;
    openDialog='edit'
  }}

/>

{#if openDialog === 'add'}
  <AddGiftIdeaDialog
    {recipient}
    onSuccess={() => openDialog = null}
    onCancel={() => openDialog = null}

  />
{/if}

{#if openDialog === 'edit'}
  <EditGiftIdeaDialog 
    {recipient}
    onSuccess={() => openDialog = null}
    onCancel={() => openDialog = null}
    onDeleteClick={() => openDialog = 'delete'}
    toEdit = {selectedIdea}
  />
{/if}

{#if openDialog === 'delete'}
  <DeleteGiftIdeaDialog 
    onSuccess={() => openDialog = null}
    onCancel={() => openDialog = null}
    onGoBack={() => openDialog = 'edit'}
    selectedIdea={selectedIdea}
  />
{/if}
