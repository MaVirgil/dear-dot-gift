<script>
  import LoginForm from "./components/LoginForm.svelte";
  import { auth } from "../../stores/authStore.js";
  import { navigate } from "svelte-routing";
  import { toast } from 'svelte-sonner';
  import PageContainer from "../../components/PageContainer.svelte";
  import GuestHeader from "../../components/GuestHeader.svelte";
  import { mapErrors } from "../../lib/mapErrors.js";
  import { onMount } from "svelte";

  let loginLoading = $state(false);
  let errorMessages = $state([]);

  onMount(() => {
    if ($auth.sessionExpired) {
      errorMessages = ['Session expired, please log in again'];
    }
  });

  async function handleLogin(formData) {
    if (loginLoading) {
      return;
    }

    loginLoading = true;
    const toastId = toast.loading('Loggin in...', { duration: Number.POSITIVE_INFINITY});
    
    const email = formData.get('email');
    const password = formData.get('password');
    const { data, error } = await auth.login(email, password);
    
    errorMessages = [];
    if (error) {
      errorMessages = mapErrors(error);
      toast.error('couldn\'t log in', { id: toastId, duration: undefined });
      loginLoading = false;
      return;
    }
    
    toast.success('Logged in!', { id: toastId, duration: undefined });
    loginLoading = false;
    navigate('/dashboard', { replace: true });
  }
</script>

<svelte:head>
  <title>Dear... | Login</title>
</svelte:head>

<PageContainer>
  <GuestHeader />
  <div class='form-container'>
    <LoginForm onSubmit={handleLogin} disabled={loginLoading} errors={errorMessages} title='Sign in'/>
  </div>
</PageContainer>

<style>
  .form-container {
    padding-top: 0;
    width: 100%;
    max-width: 400px;
    min-width: 230px;
  }
</style>