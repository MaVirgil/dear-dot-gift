<script>
  import { onMount } from "svelte";
  import { navigate } from "svelte-routing";
  const { to } = $props();

  onMount(() => {
    // setTimeout() fixes the navigate call running before the routing listens to route changes.
    // Can be removed when auth store is implemented
    setTimeout(() => {
      navigate(to, { replace: true });
    }, 0);
  });

</script>