<script>
  import Form from '../../../components/form/Form.svelte';
  import Button from '../../../components/Button.svelte';
  import FormInput from '../../../components/form/FormInput.svelte';
  import { Link } from 'svelte-routing';

  const { onSubmit, disabled = false, errors, title } = $props();  
  let email = $state(undefined);
  let firstName = $state(undefined);
  let lastName = $state(undefined);
  let password = $state(undefined);
  let passwordRepeated = $state(undefined);
</script>

<Form onSubmit={onSubmit} {disabled} {errors} title={title}>
  <p class='sign-in-cta'>Already registered? <Link to='/login'>Sign in</Link> here</p>
  <FormInput
    labelText='Email'
    name='email'
    type='email'
    bind:bindValue={email}
    placeholder='JaneDoe@example.org'
    required 
  />
  <FormInput
    labelText='First name'
    type='text'
    placeholder='Jane...'
    name='firstName'
    bind:bindValue={firstName}
    required
  />
  <FormInput
    labelText='Last name'
    type='text'
    placeholder='Doe'
    name='lastName'
    bind:bindValue={lastName}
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
  <FormInput
    labelText='Repeat password'
    name='passwordRepeated'
    type='password'
    placeholder='password...'
    bind:bindValue={passwordRepeated}
    required
  />
  <Button variant='primary' {disabled}>{disabled ? 'Registering...' : 'Register'}</Button>
</Form>

<style>
  .sign-in-cta {
    text-align: left;
    margin: 0;
    color: var(--text-de-emph);
    font-size: var(--font-size-aside);
  }
</style>