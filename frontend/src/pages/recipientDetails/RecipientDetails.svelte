<script>
  import { link } from "svelte-routing";
  import { userData } from "../../stores/userDataStore.js";
  import PageContainer from "../../components/PageContainer.svelte";
  import Header from "../../components/Header.svelte";
  import RecipientSection from "./recipient/RecipientSection.svelte";
  import OccasionsSection from "./occasions/OccasionsSection.svelte";
  import GiftIdeasSection from "./giftIdeas/GiftIdeasSection.svelte";

  const { targetId } = $props();

  const { recipients, error, loading } = $derived($userData);

  const recipient = $derived.by(() => 
    recipients?.find((recipient) => recipient.id === targetId)
  );

</script>

<PageContainer>
  <Header />
  {#if loading}
    <p>Loading</p>
  {:else if !recipient}
    <p>Not found!</p>
    <a href='/dashboard' use:link>Back to dashboard</a>
  {:else}
    <RecipientSection {recipient}/>
    <OccasionsSection {recipient}/>
    <GiftIdeasSection {recipient}/>
  {/if}
</PageContainer>

<style>

</style>