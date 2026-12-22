<script>
  import Button from "../../../components/Button.svelte";
  import OccasionsList from './OccasionsList.svelte';
  import EditOccasionDialog from './EditOccasionDialog.svelte';
  import DeleteOccasionDialog from './DeleteOccasionDialog.svelte';
  import AddOccasionDialog from './AddOccasionDialog.svelte';

  const { recipient } = $props();

  const occasions = $derived(recipient.occasions);
  let selectedOccasion = $state(null);
  let openDialog = $state(null);

</script>

<div class="occasions-container">
  <div class="occasions-header-container">
    <h3 class="occasions-header">Occasions</h3>
    <Button variant='minimal' onPress={() => openDialog = 'add'}>+ Add Occasion</Button>
  </div>
  <OccasionsList
    {occasions}
    onSelect={(occasion) => {
      selectedOccasion = occasion;
      openDialog = 'edit';
    }}
  />
</div>

{#if openDialog === 'add'}
  <AddOccasionDialog 
    {recipient}
    onCancel={() => openDialog = null}
    onSuccess={() => openDialog = null}
  />
{/if}

{#if openDialog === 'edit'}
  <EditOccasionDialog
    toEdit={selectedOccasion}
    onCancel={() => openDialog = null}
    onSuccess={() => openDialog = null}
    onDeleteClick={() => {
      openDialog = 'delete';
    }}
  />
{/if}


{#if openDialog === 'delete'}
  <DeleteOccasionDialog 
    toDelete={selectedOccasion}
    onCancel={() => openDialog = null}
    onGoBack={() => openDialog = 'edit'}
    onSuccess={() => openDialog = null}
  />
{/if}

<style>
  .occasions-container {
    margin: 0;
    padding: 0;
    margin-top: var(--gap-large);
    max-width: 800px;
    width: 100%;
    display: flex;
    flex-direction: column;
  }

  .occasions-header-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .occasions-header {
    margin: 0;
  }
</style>