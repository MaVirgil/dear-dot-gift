<script>
  import Header from "../../components/Header.svelte";
  import PageContainer from "../../components/PageContainer.svelte";
  import { auth } from "../../stores/authStore.js";
  import { userData } from "../../stores/userDataStore.js";
  import PeopleCard from "./people/PeopleCard.svelte";
  import UpcomingOccasionsCard from "./upcoming/UpcomingOccasionsCard.svelte";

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
      <h3 class="section-header">Upcoming</h3>
        <UpcomingOccasionsCard recipients={recipients}/>
    </div>
    <div class='card-container'>
      <h3 class='section-header'>people</h3>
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
    margin: var(--gap-normal) 0 var(--gap-small) 0;
  }
</style>
