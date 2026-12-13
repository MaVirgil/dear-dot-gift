<script>
  import GuestHeader from "../../components/GuestHeader.svelte";
  import PageContainer from "../../components/PageContainer.svelte";
  import { Link } from 'svelte-routing'
  import { auth } from "../../stores/authStore.js";
</script>

<PageContainer>
  <GuestHeader />
  <h2>This is a temporary front page!</h2>
  <Link to='/login'>Sign in here</Link>
</PageContainer>
