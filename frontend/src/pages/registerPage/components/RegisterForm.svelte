<script>
  import Form from '../../../components/form/Form.svelte';

  const { onSubmit, disabled = false, errors} = $props();  
  let email = $state(undefined);
  let password = $state(undefined);
  let firstName = $state(undefined);
  let lastName = $state(undefined);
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
    <label for="first-name-input">First name</label>
    <input
      id="first-name-input"
      type="text"
      name="firstName"
      required
      bind:value={firstName}
    />
  </div>
  <div class="input-container">
    <label for="last-name-input">Last name</label>
    <input
      id="last-name-input"
      type="text"
      name="lastName"
      required
      bind:value={lastName}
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
  <button>{disabled ? 'Registering...' : 'Register'}</button>
</Form>