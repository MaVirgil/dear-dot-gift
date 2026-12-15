<script>
  import { toast } from 'svelte-sonner';
  import Modal from "../../../../components/Modal.svelte";
  import Button from "../../../../components/Button.svelte";
  import OccasionPill from "./OccasionPill.svelte";
  import AddOccasionForm from "./AddOccasionForm.svelte";
  import { userData } from '../../../../stores/userDataStore.js';

  const { recipient } = $props();
  const occasions = $derived(recipient.occasions);

  let showAddOccasionModal = $state(false);
  let addOccasionIsLoading = $state(false);

  async function handleAddOccasion(formData) {
    if (addOccasionIsLoading) {
      return;
    }
    addOccasionIsLoading = true;
    const toastId = toast.loading('Adding occasion...', { duration: Number.POSITIVE_INFINITY });

    const name = formData.get('name');
    const date = formData.get('date');
    const recurring = formData.get('recurring') === 'on';

    console.log(date);

    const { data, error } = await userData.addOccasion(
      {
        name,
        date,
        recurring,
      },
      recipient.id,
    );

    if (error) {
      console.log('error:', error);
      addOccasionIsLoading = false;
      toast.error('An error occured, please try again later', { id: toastId, duration: undefined });
      return;
    }

    addOccasionIsLoading = false;
    toast.success('Occasion added', { id: toastId, duration: undefined });
    showAddOccasionModal = false;
  }
</script>

<div class="occasions-container">
  <div class="occasions-header-container">
    <h3 class="occasions-header">Occasions</h3>
    <Button variant='minimal' onPress={() => showAddOccasionModal = true}>+ Add Occasion</Button>
  </div>
  <div class="occasion-pills-container">
    {#if occasions.length === 0}
      <div class='empty-section'>
        <h3 class='empty-header'>No occasions yet</h3>
        <p class='empty-description'>Add an occasion to start writing down gift-ideas</p>
      </div>
    {/if}
    {#each occasions as occasion (occasion.id)}
      <OccasionPill {occasion}/>
    {/each}
  </div>
</div>

<Modal bind:showModal={showAddOccasionModal}>
  <AddOccasionForm
    title='Add occasion'
    onSubmit={handleAddOccasion} 
    onCancel={() => showAddOccasionModal = false}
  />
</Modal>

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

  .occasion-pills-container {
    margin-top: var(--gap-normal);
    display: flex;
    gap: var(--gap-normal);
    flex-wrap: wrap;
  }

  .empty-description {
    color: var(--text-de-emph);
    font-size: var(--font-size-aside);
  }

  .empty-section {
    width: 100%;
    text-align: center;
  }
  
  .empty-header {
    margin: 0;
    margin-bottom: var(--gap-small);
  }
</style>