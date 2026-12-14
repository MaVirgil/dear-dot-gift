<script>
  import GuestHeader from "../../components/GuestHeader.svelte";
  import PageContainer from "../../components/PageContainer.svelte";
  import { Link } from 'svelte-routing'
  import { auth } from "../../stores/authStore.js";
</script>

<PageContainer>
  <GuestHeader />
  <p>This is p</p>
  <h1>This is an h1</h1>
  <h2>This is an h2</h2>
  <h3>This is an h3</h3>
  <h4>This is an h4</h4>
  <Link to='/login'>Sign in here</Link>
</PageContainer>
