<script>
  import { Toaster } from 'svelte-sonner';
  import { onMount } from 'svelte';
  import { auth } from './stores/authStore.js'
  import { userData } from './stores/userDataStore.js';
  import connection from './lib/connection.js';
  import { Router, Route } from 'svelte-routing';
  import ProtectedRoute from './components/ProtectedRoute.svelte';
  import GuestRoute from './components/GuestRoute.svelte';
  import FrontPage from './pages/frontPage/FrontPage.svelte';
  import LoginPage from './pages/loginPage/LoginPage.svelte';
  import RegisterPage from './pages/registerPage/RegisterPage.svelte';
  import Dashboard from './pages/dashboard/Dashboard.svelte';
  import RecipientDetails from './pages/recipientDetails/RecipientDetails.svelte';

  onMount(() => {
    auth.init();
  });

  const userId = $derived($auth.user?.id);

  $effect(() => {
    if (userId) {
      console.log('user detected, connecting to socket...');
      connection.connect();
    }

    return () => {
      console.log('cleaning up and disconnecting...');
      connection.disconnect();
      userData.reset();
    }
  });

  const url = '';
</script>

<Toaster position='bottom-center' closeButton duration='1200'/>
<Router {url}>
  <GuestRoute path='/' redirectTo='/dashboard'>
    <FrontPage />
  </GuestRoute>

  <ProtectedRoute path='/dashboard/*' redirectTo='/login'>
    <Router>
      <Route path='/'>
        <Dashboard />
      </Route>
      <Route path='/recipients/:id' let:params>
        <RecipientDetails targetId={params.id} />
      </Route>
    </Router>
  </ProtectedRoute>

  <GuestRoute path='/login' redirectTo='/dashboard'>
    <LoginPage />
  </GuestRoute>

  <GuestRoute path='/register' redirectTo='/dashboard'>
    <RegisterPage />
  </GuestRoute>

</Router>
