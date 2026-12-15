<script>
  import PeopleCard from "./components/people/People.svelte";
  import UpcomingOccasionsCard from "./components/upcoming/UpcomingOccasions.svelte";
  import Header from "../../components/Header.svelte";
  import PageContainer from "../../components/PageContainer.svelte";
  import { userData } from "../../stores/userDataStore.js";

  const { recipients, error, loading } = $derived($userData);
</script>

<svelte:head>
  <title>Dear...</title>
</svelte:head>

<PageContainer>
  <Header />
  {#if loading}
    <p>recipients loading...</p>
  {:else}
    {#if error}
      <!-- TODO: make error-container a component -->
      <div class="error-container">
        <p>Error: {error}</p>
      </div>
    {/if}
    <UpcomingOccasionsCard recipients={recipients}/>
    <PeopleCard recipients={recipients}/>
  {/if}
</PageContainer>

<style>

</style>
