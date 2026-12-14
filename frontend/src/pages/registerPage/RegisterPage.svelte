<script>
  import authFetch from "../../lib/authFetch.js";
  import { navigate } from "svelte-routing";
  import { toast } from 'svelte-sonner';
  import RegisterForm from "./components/RegisterForm.svelte";
  import PageContainer from "../../components/PageContainer.svelte";
  import GuestHeader from "../../components/GuestHeader.svelte";

  let registerLoading = $state(false);

  async function handleRegister(formData) {
    registerLoading = true;
    const toastId = toast.loading('Registering...', { duration: Number.POSITIVE_INFINITY});

    const email = formData.get('email');
    const password = formData.get('password');
    const firstName = formData.get('firstName');
    const lastName = formData.get('lastName');

    const { data, error } = await authFetch.register(
      email,
      password,
      firstName,
      lastName,
    );

    if (error) {
      if (error.error === 'validation_failed') {
        toast.error('Invalid input', { id: toastId, duration: undefined });  
      } else {
        toast.error('Something went wrong, please try again later', { id: toastId, duration: undefined });
        console.log('an unexpected error occured during signup:', error);
      }
      registerLoading = false;
      return;
    }

    toast.success('Account registered!', { id: toastId, duration: undefined });
    registerLoading = false;
    navigate('/login', { replace: true });
  }
</script>

<svelte:head>
  <title>Dear... | Register</title>
</svelte:head>


<PageContainer>
  <GuestHeader />
  <div class='form-container'>
    <RegisterForm onSubmit={handleRegister} disabled={registerLoading} title='Sign up'/>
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