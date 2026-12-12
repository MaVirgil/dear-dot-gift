<script>
  import PageContainer from "../../components/PageContainer.svelte";
  console.log('loaded front page...');
  import { auth } from "../../stores/authStore.js";
</script>

<PageContainer>
  <h1>Front page</h1>
  <h2>Hello {$auth.user.firstName}!</h2>
</PageContainer>