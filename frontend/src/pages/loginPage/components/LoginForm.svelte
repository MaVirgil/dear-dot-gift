<script>
  import Form from '../../../components/form/Form.svelte';

  const { onSubmit, disabled = false, errors} = $props();  
  let email = $state(undefined);
  let password = $state(undefined);
</script>

<Form onSubmit={onSubmit} {disabled} {errors}>
  <div class="input-container">
    <label for="email-input">Email</label>
    <input
      id="email-input"
      type="email"
      name="email"
      required
      placeholder="email@example.org"
      bind:value={email}
    />
  </div>
  <div class="input-container">
    <label for="password-input">Password</label>
    <input
      id="password-input"
      type="password"
      name="password"
      required
      placeholder="password..."
      bind:value={password}
    />
  </div>
  <button>{disabled ? 'Logging in...' : 'Log in'}</button>
</Form>