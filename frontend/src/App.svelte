<script>
  import { onMount } from 'svelte';
  import { auth } from './stores/authStore.js'
  import { Router, Route } from 'svelte-routing';
  import ProtectedRoute from './components/ProtectedRoute.svelte';
  import FrontPage from './pages/frontPage/FrontPage.svelte';

  onMount(() => {
    auth.init();
  });

  const url = '';
</script>

<Router {url}>

  <Route path='/'>
    <FrontPage />
  </Route>

  <Route path='/test'>
    <h1>test</h1>
  </Route>

  <ProtectedRoute path='/protected' redirectTo='/'>
    <h1>Protected route</h1>
  </ProtectedRoute>

</Router>
