<script>
  import { Toaster } from 'svelte-sonner';
  import { onMount } from 'svelte';
  import { auth } from './stores/authStore.js'
  import connection from './lib/connection.js';
  import { Router, Route } from 'svelte-routing';
  import ProtectedRoute from './components/ProtectedRoute.svelte';
  import GuestRoute from './components/GuestRoute.svelte';
  import FrontPage from './pages/frontPage/FrontPage.svelte';
  import LoginPage from './pages/loginPage/LoginPage.svelte';
  import RegisterPage from './pages/registerPage/RegisterPage.svelte';
  import Dashboard from './pages/dashboard/Dashboard.svelte';

  onMount(() => {
    auth.init();
  });

  $effect(() => {
    console.log('running effect...');
    if ($auth.user) {
      console.log('user detected, connecting to socket...');
      connection.connect();
    } else {
      console.log('disconnecting...');
      connection.disconnect();
    }

    return () => {
      console.log('disconnecting...');
      connection.disconnect();
    }
  });

  const url = '';
</script>

<Toaster position='top-center' closeButton/>
<Router {url}>
  <GuestRoute path='/' redirectTo='/dashboard'>
    <FrontPage />
  </GuestRoute>

  <ProtectedRoute path='/dashboard' redirectTo='/login'>
    <Dashboard />
  </ProtectedRoute>

  <GuestRoute path='/login' redirectTo='/dashboard'>
    <LoginPage />
  </GuestRoute>

  <GuestRoute path='/register' redirectTo='/dashboard'>
    <RegisterPage />
  </GuestRoute>

</Router>
