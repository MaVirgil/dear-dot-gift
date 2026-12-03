<script>
  import { Router, Route } from 'svelte-routing';
  import ProtectedRoute from './components/ProtectedRoute.svelte';
  import FrontPage from './pages/frontPage/FrontPage.svelte';

  const url = '';
</script>

<Router {url}>

  <Route path='/'>
    <FrontPage />
  </Route>

  <ProtectedRoute path='/protected' redirectTo='/'>
    <h1>Protected route</h1>
  </ProtectedRoute>

</Router>
<h1>Front Page</h1>
