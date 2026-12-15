<script>
  import Header from "../../components/Header.svelte";
  import PageContainer from "../../components/PageContainer.svelte";
  import PeopleCard from "./people/PeopleCard.svelte";
  import UpcomingOccasionsCard from "./upcoming/UpcomingOccasionsCard.svelte";
  import PlusCircleIcon from 'phosphor-svelte/lib/PlusCircleIcon'
  import { userData } from "../../stores/userDataStore.js";
  import Button from "../../components/Button.svelte";
  import Modal from "../../components/Modal.svelte";
  import AddPersonForm from "./components/AddPersonForm.svelte";

  const { recipients, error, loading } = $derived($userData);
  let showModal = $state(false);
  let addPersonIsLoading = $state(false);

  function handleAddPerson() {
    showModal = true;
  }

  async function handlePersonSubmit(formData) {
    if (addPersonIsLoading) {
      return;
    }

    addPersonIsLoading = true;

    const name = formData.get('name');
    const { data, error } = await userData.addRecipient(name);

    if (error) {
      console.log('oh no an error!', error);
      addPersonIsLoading = false;
      return;
    }

    console.log('person added!', data);
    addPersonIsLoading = true;
    showModal = false;
  }

  function handleAddPersonCancel() {
    console.log('cancelling...');
    showModal = false;
  }
</script>

<PageContainer>
  <Header />
  {#if loading}
  <p>recipients loading...</p>
  {:else if error}
  <p>{error.description}</p>
  {:else if !recipients?.length}
  <p>No recipients yet! Add one to get started</p>
  {:else}
  <div class='card-container'>
    <div class="header-container">
      <h3 class='section-header'>Upcoming</h3>
    </div>
    <UpcomingOccasionsCard recipients={recipients}/>
  </div>
  <div class='card-container'>
    <div class="header-container">
      <h3 class='section-header'>people</h3>
        <Button variant='minimal' onPress={handleAddPerson}>
          + add person
        </Button>
      </div>
      <PeopleCard recipients={recipients}/>
    </div>
    {/if}
</PageContainer>
<Modal bind:showModal class='add-person-modal'>
  <div class="person-form-container">
    <AddPersonForm
      title='Add Person'
      onCancel={handleAddPersonCancel}
      onSubmit={handlePersonSubmit}
      disabled={addPersonIsLoading}
    />
  </div>
</Modal>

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
