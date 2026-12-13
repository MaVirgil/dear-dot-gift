<script>
  import { onMount } from "svelte";
  import Header from "../../components/Header.svelte";
  import PageContainer from "../../components/PageContainer.svelte";
  import { auth } from "../../stores/authStore.js";
  import { userData } from "../../stores/userDataStore.js";

  onMount(async () => {
    await userData.load();
  });

  const { recipients, error, loading } = $derived($userData); 
</script>

<PageContainer>
  <Header />
  <h1>Front page</h1>
  {#if loading}
    <p>recipients loading...</p>
  {:else}
    <p>{recipients[0].name}</p>
  {/if}
  <h2>Hello {$auth.user.firstName}!</h2>
</PageContainer>
