<script>
  import authFetch from "../../lib/authFetch.js";
  import { navigate } from "svelte-routing";
  import RegisterForm from "./components/RegisterForm.svelte";
  import PageContainer from "../../components/PageContainer.svelte";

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

<PageContainer>
  <h1>Register</h1>
  <RegisterForm onSubmit={handleRegister} disabled={registerLoading}/>
</PageContainer>