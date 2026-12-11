<script>
  import { auth } from '../stores/authStore.js';
  import { Route } from 'svelte-routing'
  import Redirect from './Redirect.svelte';

  const authLoading = $derived($auth.loading);
  const user = $derived($auth.user);

  const { path, redirectTo, allowed = false, children } = $props();
</script>

<Route path={path}>
  {#if authLoading}
    <p>loading</p>
  {:else if !user}
    <Redirect to={redirectTo}/>
  {:else}
    {@render children()}
  {/if}
</Route>