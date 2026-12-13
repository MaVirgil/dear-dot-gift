<script>
  import LoginForm from "./components/LoginForm.svelte";
  import { auth } from "../../stores/authStore.js";
  import { navigate } from "svelte-routing";
  import PageContainer from "../../components/PageContainer.svelte";
  import GuestHeader from "../../components/GuestHeader.svelte";

  let loginLoading = $state(false);

  async function handleLogin(formData) {
    console.log(formData.get('testValue'));
    loginLoading = true;

    const email = formData.get('email');
    const password = formData.get('password');
    const { result, error } = await auth.login(email, password);
    loginLoading = false;
    
    navigate('/', { replace: true });
  }
</script>

<svelte:head>
  <title>Dear... | Login</title>
</svelte:head>

<PageContainer>
  <GuestHeader />
  <div class='form-container'>
    <LoginForm onSubmit={handleLogin} disabled={loginLoading} title='Sign in'/>
  </div>
</PageContainer>

<style>
  .form-container {
    margin-top: var(--gap-xlarge);
    padding-top: 0;
    width: 100%;
    max-width: 400px;
    min-width: 230px;
  }
</style>