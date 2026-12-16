<script>
  import { link } from "svelte-routing";
  import PageContainer from "../../components/PageContainer.svelte";
  import { userData } from "../../stores/userDataStore.js";
  import DetailsHeader from "./components/detailsHeader/DetailsHeader.svelte";
  import Header from "../../components/Header.svelte";
  import OccasionsSection from "./components/occasionsSection/OccasionsSection.svelte";
  import GiftIdeasSection from "./components/giftIdeasSection/GiftIdeasSection.svelte";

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
    <DetailsHeader {recipient}/>
    <OccasionsSection recipient={recipient}/>
    <GiftIdeasSection recipient={recipient}/>
  {/if}
</PageContainer>

<style>

</style>