<script>
  import Button from "../../../../components/Button.svelte";
  import GiftIdeasCard from "./GiftIdeasCard.svelte";
  import GiftIdeasHeader from "./GiftIdeasHeader.svelte";

  const { recipient } = $props();
  let currentTab = $state('open');
</script>

<GiftIdeasHeader bind:currentTab recipient={recipient}/>
<GiftIdeasCard recipient={recipient} tab={currentTab}/>


