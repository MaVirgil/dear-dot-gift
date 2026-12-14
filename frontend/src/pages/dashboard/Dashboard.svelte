<script>
  import Header from "../../components/Header.svelte";
  import PageContainer from "../../components/PageContainer.svelte";
  import { auth } from "../../stores/authStore.js";
  import { userData } from "../../stores/userDataStore.js";
  import UpcomingOccasionsCard from "./upcoming/UpcomingOccasionsCard.svelte";

  const { recipients, error, loading } = $derived($userData); 
</script>

<PageContainer>
  <Header />
  <h2>Upcoming</h2>
  {#if loading}
    <p>recipients loading...</p>
  {:else if error}
    <p>{error.description}</p>
  {:else if !recipients?.length}
    <p>No recipients yet! Add one to get started</p>
  {:else}
    <UpcomingOccasionsCard recipients={recipients}/>
  {/if}
</PageContainer>
