<script>
  import { Route } from 'svelte-routing'
  import Redirect from './Redirect.svelte';

  const { path, redirectTo, allowed = false, children } = $props();
</script>

<Route path={path}>
  {#if !allowed}
    <Redirect to={redirectTo}/>
  {:else}
    {@render children()}
  {/if}
</Route>