<script>
  import RecipientsList from "./RecipientsList.svelte";
  import RecipientsHeader from "./RecipientsHeader.svelte";
  import AddRecipientDialog from "./AddRecipientDialog.svelte";

  const { recipients } = $props();
  let openDialog = $state(null);
</script>

<div class='container'>
  <RecipientsHeader {recipients} onAddPress={() => openDialog = 'add'}/>
  <RecipientsList {recipients}/>
</div>

{#if openDialog === 'add'}
  <AddRecipientDialog 
    onCancel={() => openDialog = null}
    onSucces={() => openDialog = null}
  />
{/if}

<style>
  .container {
    width: 100%;
    max-width: 800px;
    padding: 0;
    margin: 0;
  }
</style>
