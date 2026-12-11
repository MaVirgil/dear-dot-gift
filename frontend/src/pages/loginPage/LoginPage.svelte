<script>
  import LoginForm from "./components/LoginForm.svelte";
  import { auth } from "../../stores/authStore.js";
  import { navigate } from "svelte-routing";

  let loginLoading = $state(false);

  async function handleLogin(formData) {
    loginLoading = true;

    const email = formData.get('email');
    const password = formData.get('password');
    const { result } = await auth.login(email, password);
    loginLoading = false;
    
    navigate('/', { replace: true });
  }
</script>

<h1>Login!</h1>
<LoginForm onSubmit={handleLogin} disabled={loginLoading}/>