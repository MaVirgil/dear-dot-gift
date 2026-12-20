<script>
  import Button from "../../../../components/Button.svelte";
  import Form from "../../../../components/form/Form.svelte";
  import FormInput from "../../../../components/form/FormInput.svelte";

  const { title, onCancel, onSubmit, disabled = false, errors } = $props();

</script>

<div class="form-container">
  <Form {title} onSubmit={onSubmit} {disabled} {errors}>
    <FormInput 
      name='name'
      labelText='Name'
      type='text'
      required
    />
    <FormInput 
      name='date'
      labelText='Date'
      type='date'
      required
    />
    <FormInput 
      name='recurring'
      labelText='Recurring?'
      type='checkbox'
    />
    <div class="buttons-container">
      <Button
        onPress={() => {
          onCancel();
        }}
        type='button' {disabled}
      >
        Cancel
      </Button>
      <Button variant='primary' type='submit' {disabled}>
        {disabled ? 'Submitting...' : 'Submit'}
      </Button>
    </div>
  </Form>
</div>

<style>
  .form-container {
    width: 320px;
  }

  .buttons-container {
    display: flex;
    justify-content: space-between;
  }
</style>
