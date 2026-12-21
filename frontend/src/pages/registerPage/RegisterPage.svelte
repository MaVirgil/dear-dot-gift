<script>
  import authFetch from "../../lib/authFetch.js";
  import { navigate } from "svelte-routing";
  import { toast } from 'svelte-sonner';
  import RegisterForm from "./components/RegisterForm.svelte";
  import PageContainer from "../../components/PageContainer.svelte";
  import GuestHeader from "../../components/GuestHeader.svelte";
  import { Key } from "phosphor-svelte";

  let registerLoading = $state(false);
  let errorMessages = $state([]);

  async function handleRegister(formData) {
    if(registerLoading) {
      return;
    }

    registerLoading = true;
    
    const email = formData.get('email');
    const password = formData.get('password');
    const passwordRepeated = formData.get('passwordRepeated');
    const firstName = formData.get('firstName');
    const lastName = formData.get('lastName');
    
    if (password !== passwordRepeated) {
      errorMessages = [];
      errorMessages.push('passwords must match');
      registerLoading = false;
      return;
    }
    
    const toastId = toast.loading('Registering...', { duration: Number.POSITIVE_INFINITY});

    const { data, error } = await authFetch.register(
      email,
      password,
      firstName,
      lastName,
    );

    errorMessages = [];
    if (error) {
      if (error.error === 'validation_failed' || error.error === 'email_taken') {
        toast.error('Invalid input', { id: toastId, duration: undefined }); 
        Object.entries(error.fields)
          .forEach(([key, value]) => errorMessages.push(`${key} ${value}`));
      } else if(error.description) {
        toast.error(error.description, { id: toastId, duration: undefined });
        errorMessages.push(error.description);
      } else {
        toast.error('Something went wrong, please try again later', { id: toastId, duration: undefined });
        errorMessages.push('Something went wrong. Please try again later');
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
    <RegisterForm onSubmit={handleRegister} disabled={registerLoading} errors={errorMessages} title='Sign up'/>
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