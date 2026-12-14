<script>
  import Header from "../../components/Header.svelte";
  import PageContainer from "../../components/PageContainer.svelte";
  import PeopleCard from "./people/PeopleCard.svelte";
  import UpcomingOccasionsCard from "./upcoming/UpcomingOccasionsCard.svelte";
  import PlusCircleIcon from 'phosphor-svelte/lib/PlusCircleIcon'
  import { userData } from "../../stores/userDataStore.js";
  import Button from "../../components/Button.svelte";

  const { recipients, error, loading } = $derived($userData); 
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
        <Button variant='minimal'>
          + add person
        </Button>
      </div>
      <PeopleCard recipients={recipients}/>
    </div>
    {/if}
</PageContainer>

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

</style>
