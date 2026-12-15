<script>
  import Button from "../../../../components/Button.svelte";
  import Form from "../../../../components/form/Form.svelte";
  import FormInput from "../../../../components/form/FormInput.svelte";

  const { title, onCancel, onSubmit, disabled = false, errors } = $props();

  let nameInput = $state();
  let dateInput = $state();
  let recurringInput = $state(true);

  async function clearInputs(callback, formData) {
    await callback(formData);
    nameInput = undefined;
    dateInput = undefined;
    recurringInput = true;
  }
</script>

<div class="form-container">
  <Form {title} onSubmit={async (formData) => clearInputs(onSubmit, formData)} {disabled} {errors}>
    <FormInput 
      bind:bindValue={nameInput}
      name='name'
      labelText='Name'
      type='text'
      required
    />
    <FormInput 
      bind:bindValue={dateInput}
      name='date'
      labelText='Date'
      type='date'
      required
    />
    <FormInput 
      bind:bindValue={recurringInput}
      name='recurring'
      labelText='Recurring?'
      type='checkbox'
    />
    <div class="buttons-container">
      <Button
        onPress={() => {
          nameInput = undefined;
          dateInput = undefined;
          recurringInput = true;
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
