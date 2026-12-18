<script>
  import Form from '../../../components/form/Form.svelte';
  import FormInput from '../../../components/form/FormInput.svelte';
  import Button from '../../../components/Button.svelte';
  import { Link } from 'svelte-routing';

  const { onSubmit, disabled = false, errors, title } = $props();  
  let email = $state(undefined);
  let password = $state(undefined);
</script>

<Form onSubmit={onSubmit} {disabled} {errors} title={title}>
  <FormInput
    labelText='Email'
    name='email'
    type='email'
    bind:bindValue={email}
    placeholder='email@example.org'
    required 
  />
  <FormInput
    labelText='Password'
    name='password'
    type='password'
    placeholder='password...'
    bind:bindValue={password}
    required
  />
  <Button variant='primary' {disabled}>{disabled ? 'Logging in...' : 'Log in'}</Button>
  <p class='signup-cta'>No user yet? <Link to='/register'>Register</Link> here</p>
</Form>

<style>
  .signup-cta {
    text-align: left;
    margin: 0;
    color: var(--text-de-emph);
    font-size: var(--font-size-aside);
  }
</style>