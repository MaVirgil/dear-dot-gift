<script>
  import Button from "../../../../components/Button.svelte";
  import Form from "../../../../components/form/Form.svelte";
  import FormInput from "../../../../components/form/FormInput.svelte";

  const { title, onCancel, initialValue, onSubmit, disabled = false, errors } = $props();

  // TODO: look into alternatives to mutating derived value (although it works for now)
  let nameInput = $derived(initialValue);
</script>

<div class="form-container">
  <Form {title} {onSubmit} {disabled} {errors}>
    <FormInput 
      bind:bindValue={nameInput}
      name='name'
      labelText='Name'
      type='text'
      required
    />
    <div class="buttons-container">
      <Button
        onPress={() => {
          nameInput = initialValue;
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