<script>
  import Button from "./Button.svelte";
  import Logo from "./Logo.svelte";
  import { toast } from 'svelte-sonner';
  import { auth } from "../stores/authStore.js";
  import { Link, navigate } from "svelte-routing";

  async function handleLogout() {
    const toastId = toast.loading('Loggin out...', { duration: Number.POSITIVE_INFINITY});
    const { error } = await auth.logout();

    if (error) {
      // this really shouldn't happen...
      toast.error('We couldn\'t log you out, please try again later', { id: toastId, duration: undefined });
      return;
    }

    toast.success('Logged out!', { id: toastId, duration: undefined });
    navigate('/');
  }
</script>

<div class='header'>
  <div class='content'>
    <Link><Logo size='small'/></Link>
    <nav class='nav-links'>
      <Button>Settings</Button>
      <Button onPress={handleLogout}>Log out</Button>
    </nav>
  </div>
</div>

<style>
  .header {
    max-width: 800px;
    width: 100%;
    background-color: var(--surface);
    margin-top: var(--gap-normal);
    border-radius: var(--rounding);
  }

  .content {
    padding-block: var(--gap-small);
    padding-inline: var(--gap-normal);
    display: flex;
    justify-content: space-between;
  }

  .nav-links {
    display: flex;
    align-items: center;
    justify-content: space-around;
    gap: var(--gap-small);
  }
</style>