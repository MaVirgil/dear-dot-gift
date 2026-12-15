<script>
  import Modal from "../../../../components/Modal.svelte";
  import Button from "../../../../components/Button.svelte";
  import AddPersonForm from "./AddPersonForm.svelte";
  import Section from "../../../../components/sectionedCard/Section.svelte";
  import SectionedCard from "../../../../components/sectionedCard/SectionedCard.svelte";
  import CaretRightIcon from "phosphor-svelte/lib/CaretRightIcon";
  import { userData } from "../../../../stores/userDataStore.js";

  const { recipients } = $props();
  let addPersonIsLoading = $state(false);
  let showModal = $state(false);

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
    addPersonIsLoading = false;
    showModal = false;
  }

  function handleAddPersonCancel() {
    console.log('cancelling...');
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
  <SectionedCard>
    {#each recipients as recipient (recipient.id)}
      <Section href='/dashboard/recipients/{recipient.id}'>
        <div class="segment">
          <p class="name">{recipient.name}</p>
        </div>
        <div class="segment">
          <p class="gift-ideas">{recipient.giftIdeas.length} ideas</p>
          <CaretRightIcon />
        </div>
      </Section>
    {/each}
  </SectionedCard>
</div>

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

  .segment {
    display: flex;
    align-items: center;
    gap: var(--gap-normal);
  }

  p {
    margin: 0;
  }

  .gift-ideas {
    color: var(--text-de-emph);
    font-size: var(--font-size-aside);
  }

  .person-form-container {
    width: 320px;
  }
  
</style>