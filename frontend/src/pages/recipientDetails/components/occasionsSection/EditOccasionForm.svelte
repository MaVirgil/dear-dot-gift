<script>
  import Button from "../../../../components/Button.svelte";
  import Form from "../../../../components/form/Form.svelte";
  import FormInput from "../../../../components/form/FormInput.svelte";

  const { 
    title, 
    occasion, 
    onCancel, 
    onSubmit, 
    onDeleteClick, 
    disabled = false, 
    errors 
  } = $props();
</script>

<div class="form-container">
  <Form {title} onSubmit={onSubmit} {disabled} {errors}>
    <FormInput
      value={occasion.name}
      name='name'
      labelText='Name'
      type='text'
      required
    />
    <FormInput
      value={occasion.date}
      name='date'
      labelText='Date'
      type='date'
      required
    />
    <FormInput
      checked={occasion.recurring}
      name='recurring'
      labelText='Recurring?'
      type='checkbox'
    />
    <div class="buttons-container">
      <Button
        variant='danger'
        type='button'
        onPress={onDeleteClick}
        {disabled}
      >
        Delete
      </Button>
      <Button
        onPress={() => {
          onCancel();
        }}
        type='button'
        {disabled}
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
