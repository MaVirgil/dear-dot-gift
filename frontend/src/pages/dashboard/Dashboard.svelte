<script>
  import ErrorBox from "../../components/ErrorBox.svelte";
  import People from "./components/people/People.svelte";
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
      <div class="error-box-container">
        <ErrorBox errorMessages={[error.description]}/>
      </div>
    {/if}
    <UpcomingOccasionsCard recipients={recipients}/>
    <People recipients={recipients}/>
  {/if}
</PageContainer>

<style>
  .error-box-container {
    margin: var(--gap-large) 0 0 0;
  }
</style>
