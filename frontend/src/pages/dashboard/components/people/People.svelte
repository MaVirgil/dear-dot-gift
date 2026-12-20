<script>
  import { toast } from "svelte-sonner";
  import Modal from "../../../../components/Modal.svelte";
  import Button from "../../../../components/Button.svelte";
  import AddPersonForm from "./AddPersonForm.svelte";
  import { userData } from "../../../../stores/userDataStore.js";
  import PeopleCard from "./PeopleCard.svelte";

  const { recipients } = $props();

  let addPersonIsLoading = $state(false);
  let submitErrors = $state([]);
  let showModal = $state(false);

  function handleAddPerson() {
    showModal = true;
  }

  async function handlePersonSubmit(formData) {
    if (addPersonIsLoading) {
      return;
    }

    submitErrors = [];
    const toastId = toast.loading('Adding person...', { duration: Number.POSITIVE_INFINITY });
    addPersonIsLoading = true;
    const name = formData.get('name');
    const { data, error } = await userData.addRecipient(name);

    if (error) {
      toast.error('Something went wrong', { id: toastId, duration: undefined });
      submitErrors.push('Something went wrong. Please try again later');
      addPersonIsLoading = false;
      return;
    }

    toast.success('Person added', { id: toastId, duration: undefined });
    addPersonIsLoading = false;
    showModal = false;
  }

  function handleAddPersonCancel() {
    showModal = false;
  }
</script>

<div class='card-container'>
  <div class="header-container">
    <h3 class='section-header'>people</h3>
      <Button variant='minimal' onPress={handleAddPerson}>
        + add person
      </Button>
  </div>
  <PeopleCard {recipients}/>
</div>

{#if showModal}
  <Modal bind:showModal>
    <div class="person-form-container">
      <AddPersonForm
        title='Add Person'
        onCancel={handleAddPersonCancel}
        onSubmit={handlePersonSubmit}
        disabled={addPersonIsLoading}
        errors={submitErrors}
      />
    </div>
  </Modal>
{/if}

<style>
 .card-container {
    width: 100%;
    max-width: 800px;
    padding: 0;
    margin: 0;
  }

  .section-header {
    margin: 0;
  }

  .header-container {
    margin: var(--gap-large) 0 var(--gap-normal) 0;
    padding-inline: var(--gap-tiny);
    display: flex;
    justify-content: space-between;
    align-items: end;
  }

  .person-form-container {
    width: 320px;
  }
  
</style>