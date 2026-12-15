<script>
  import PeopleCard from "./components/people/PeopleCard.svelte";
  import UpcomingOccasionsCard from "./components/upcoming/UpcomingOccasionsCard.svelte";
  import Header from "../../components/Header.svelte";
  import PageContainer from "../../components/PageContainer.svelte";
  import PlusCircleIcon from 'phosphor-svelte/lib/PlusCircleIcon'
  import { userData } from "../../stores/userDataStore.js";
  import Button from "../../components/Button.svelte";

  const { recipients, error, loading } = $derived($userData);
  let showModal = $state(false);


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
    <UpcomingOccasionsCard recipients={recipients}/>
    <PeopleCard recipients={recipients}/>
  {/if}
</PageContainer>

<style>

</style>
