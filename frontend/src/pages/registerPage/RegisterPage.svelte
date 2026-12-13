<script>
  import authFetch from "../../lib/authFetch.js";
  import { navigate } from "svelte-routing";
  import RegisterForm from "./components/RegisterForm.svelte";
  import PageContainer from "../../components/PageContainer.svelte";
  import GuestHeader from "../../components/GuestHeader.svelte";

  let registerLoading = $state(false);

  async function handleRegister(formData) {
    registerLoading = true;
    const email = formData.get('email');
    const password = formData.get('password');
    const firstName = formData.get('firstName');
    const lastName = formData.get('lastName');

    const { result } = await authFetch.register(
      email,
      password,
      firstName,
      lastName,
    );
    console.log('registered:', result.data?.created);
    registerLoading = false;
    navigate('/login', { replace: true });
  }
</script>

<svelte:head>
  <title>Dear... | Register</title>
</svelte:head>

<GuestHeader />

<PageContainer>
  <div class='form-container'>
    <RegisterForm onSubmit={handleRegister} disabled={registerLoading} title='Sign up'/>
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