<script>
  import { onMount } from "svelte";
  import { navigate } from "svelte-routing";
  const { to } = $props();

  onMount(() => {
    navigate(to, { replace: true });
  });

</script>