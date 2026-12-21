<script>
  import { toast } from "svelte-sonner";
  import Modal from "../../../../components/Modal.svelte";
  import Button from "../../../../components/Button.svelte";
  import AddGiftIdeaForm from "./AddGiftIdeaForm.svelte";
  import { userData } from "../../../../stores/userDataStore.js";

  let { currentTab = $bindable(), recipient } = $props();

  let showAddModal = $state(false);
  let submitIsLoading = $state(false);
  let errorMessages = $state([]);

  async function handleSubmit(formData) {
    if (submitIsLoading) {
      return;
    }

    const toastId = toast.loading('adding idea...', { duration: Number.POSITIVE_INFINITY });
    submitIsLoading = true;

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
      if (error.description) {
        toast.error(error.description, { id: toastId, duration: undefined });
        errorMessages.push(error.description);
      } else {
        toast.error('Something went wrong, please try again later', { id: toastId, duration: undefined });
        errorMessages.push('Something went wrong. Please try again later');
      }
      
      submitIsLoading = false;
      return;
    }

    toast.success('Idea added', { id: toastId, duration: undefined });
    submitIsLoading = false;
    showAddModal = false;
  }

</script>

<div class="container">
  <div class="tab-segment">
    <h3 class="title">Gift Ideas</h3>
    <div class="tabs" role="tablist">
      <button
        role='tab'
        class="tab {currentTab === 'open' ? 'active' : ''}"
        aria-selected={currentTab === 'open' ? 'true' : 'false'}
        onclick={() => currentTab = 'open'}
      >
        Open
      </button>
      <button
        role='tab'
        class="tab {currentTab === 'open' ? '' : 'active'}"
        aria-selected={currentTab === 'open' ? 'false' : 'true'}
        onclick={() => currentTab = 'given'}
      >
        Given
    </button>
    </div>
  </div>
  <Button variant='minimal' onPress={() => showAddModal = true}>+ Add idea</Button>
</div>

{#if showAddModal}
<Modal bind:showModal={showAddModal}>
  <AddGiftIdeaForm
    title='Add gift idea'
    onCancel={() => {
      showAddModal = false;
      errorMessages = [];
    }}
    onSubmit={handleSubmit}
    disabled={submitIsLoading}
    occasions={recipient.occasions}
    errors={errorMessages}
  />
</Modal>
{/if}

<style>
  .container {
    max-width: 800px;
    width: 100%;
    margin-top: var(--gap-large);
    margin-bottom: var(--gap-normal);
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0;
  }

  .tab-segment {
    display: flex;
    align-items: center;
    gap: var(--gap-normal)
  }

  .tabs {
    margin: 0;
    padding: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--gap-small);
  }

  .tab {
    cursor: pointer;
    background-color: unset;
    border: unset;
    padding: unset;
    margin: unset;
    font: inherit;
    color: inherit;
    text-align: inherit;
    margin: 0;
    padding: 0;
  }

  .tab.active {
    text-decoration: 2px underline;
    text-decoration-color: var(--primary);
  }

  .title {
    margin: 0;
    padding: 0;
  }
</style>