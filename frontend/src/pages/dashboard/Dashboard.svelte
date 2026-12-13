<script>
  import Header from "../../components/Header.svelte";
  import PageContainer from "../../components/PageContainer.svelte";
  import { auth } from "../../stores/authStore.js";
  import { userData } from "../../stores/userDataStore.js";

  const { recipients, error, loading } = $derived($userData); 
</script>

<PageContainer>
  <Header />
  {#if loading}
    <p>recipients loading...</p>
  {:else if error}
    <p>{error.description}</p>
  {:else if !recipients?.length}
    <p>No recipients yet!</p>
  {:else}
    {#each recipients as recipient (recipient.id)}
      <p>{recipient.name}</p>
    {/each}
  {/if}
  <h2>Hello {$auth.user.firstName}!</h2>
</PageContainer>
