<script>
  import ErrorBox from "../../components/ErrorBox.svelte";
  import Header from "../../components/Header.svelte";
  import PageContainer from "../../components/PageContainer.svelte";
  import UpcomingOccasionsSection from "./occasions/UpcomingOccasionsSection.svelte";
  import RecipientsSection from "./recipients/RecipientsSection.svelte";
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
    <UpcomingOccasionsSection {recipients}/>
    <RecipientsSection {recipients}/>
  {/if}
</PageContainer>

<style>
  .error-box-container {
    margin: var(--gap-large) 0 0 0;
  }
</style>
