<script>
  import Form from '../../../components/form/Form.svelte';
  import Button from '../../../components/Button.svelte';
  import FormInput from '../../../components/form/FormInput.svelte';
  import { Link } from 'svelte-routing';

  const { onSubmit, disabled = false, errors, title } = $props();  
</script>

<Form onSubmit={onSubmit} {disabled} {errors} title={title}>
  <FormInput
    labelText='Email'
    name='email'
    type='email'
    placeholder='JaneDoe@example.org'
    required
  />
  <FormInput
    labelText='First name'
    type='text'
    placeholder='Jane...'
    name='firstName'
    required
  />
  <FormInput
    labelText='Last name'
    type='text'
    placeholder='Doe'
    name='lastName'
    required
  />
  <FormInput
    labelText='Password'
    name='password'
    type='password'
    placeholder='password...'
    required
  />
  <FormInput
    labelText='Repeat password'
    name='passwordRepeated'
    type='password'
    placeholder='password...'
    required
  />
  <Button variant='primary' {disabled}>{disabled ? 'Registering...' : 'Register'}</Button>
  <p class='sign-in-cta'>Already registered? <Link to='/login'>Sign in</Link> here</p>
</Form>

<style>
  .sign-in-cta {
    text-align: left;
    margin: 0;
    color: var(--text-de-emph);
    font-size: var(--font-size-aside);
  }
</style>