<script>
  import { Toaster } from 'svelte-sonner';
  import { onMount } from 'svelte';
  import { auth } from './stores/authStore.js'
  import { Router, Route } from 'svelte-routing';
  import ProtectedRoute from './components/ProtectedRoute.svelte';
  import GuestRoute from './components/GuestRoute.svelte';
  import FrontPage from './pages/frontPage/FrontPage.svelte';
  import LoginPage from './pages/loginPage/LoginPage.svelte';
  import RegisterPage from './pages/registerPage/RegisterPage.svelte';

  onMount(() => {
    auth.init();
  });

  const url = '';
</script>

<Toaster position='top-center' closeButton/>
<Router {url}>
  <ProtectedRoute path='/' redirectTo='/login'>
    <FrontPage />
  </ProtectedRoute>

  <GuestRoute path='/login' redirectTo='/'>
    <LoginPage />
  </GuestRoute>

  <GuestRoute path='/register' redirectTo='/'>
    <RegisterPage />
  </GuestRoute>

</Router>
