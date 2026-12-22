<script>
  import { navigate } from "svelte-routing";
  import DeleteRecipientDialog from "./DeleteRecipientDialog.svelte";
  import EditRecipientDialog from "./EditRecipientDialog.svelte";
  import RecipientHeader from "./RecipientHeader.svelte";

  const { recipient } = $props();
  let openDialog = $state(null);
</script>

<RecipientHeader
  {recipient}
  onDeletePress={() => openDialog = 'delete'}
  onEditPress={() => openDialog = 'edit'}
/>

{#if openDialog === 'edit'}
  <EditRecipientDialog 
    {recipient}
    onSuccess={() => openDialog = null}
    onCancel={() => openDialog = null}
  />
{/if}

{#if openDialog === 'delete'}
  <DeleteRecipientDialog 
    {recipient}
    onCancel={() => openDialog = null}
    onSuccess={() => navigate('/dashboard', { replace: true })}
  />
{/if}
