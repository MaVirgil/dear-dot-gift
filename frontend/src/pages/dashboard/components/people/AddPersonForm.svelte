<script>
  import Button from "../../../../components/Button.svelte";
  import Form from "../../../../components/form/Form.svelte";
  import FormInput from "../../../../components/form/FormInput.svelte";

  const { title, onCancel, onSubmit, disabled = false, errors } = $props();

</script>

<Form title={title} onSubmit={onSubmit} {errors}>
  <FormInput labelText='name' name='name' required/>
  <div class="buttons-container">
    <Button onPress={onCancel} type='button' {disabled}>
      Cancel
    </Button>
    <Button variant='primary' type='submit' {disabled}>
      {disabled ? 'Submitting...' : 'Submit'}
    </Button>
  </div>
</Form>

<style>
  .buttons-container {
    display: flex;
    justify-content: space-between;
  }
</style>