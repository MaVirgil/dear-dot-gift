<script>
  import Logo from "./Logo.svelte";
  import { Link } from "svelte-routing";
</script>

<div class="guest-header">
  <Link to='/'><Logo size='large'/></Link>
</div>

<style>
  .guest-header {
    margin: var(--gap-xlarge) 0 var(--gap-large) 0;

  }
</style>