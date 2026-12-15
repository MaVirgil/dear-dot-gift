<script>
  import { link } from "svelte-routing";
  import PageContainer from "../../components/PageContainer.svelte";
  import { userData } from "../../stores/userDataStore.js";

  const { targetId } = $props();

  const recipient = $derived.by(() => 
    $userData.recipients?.find((recipient) => recipient.id === targetId)
  );

</script>

<PageContainer>
  {#if !recipient}
    <p>Not found!</p>
    <a href='/dashboard' use:link>Back to dashboard</a>
  {:else}
    <h2>{recipient.name}</h2>
  {/if}
</PageContainer>

<style>

</style>