<script>
  import Form from "../../../components/form/Form.svelte";
  import FormInput from "../../../components/form/FormInput.svelte";
  import Button from "../../../components/Button.svelte";

  // TODO: merge with EditGiftIdeaForm.svelte
  const { 
    title, 
    onCancel, 
    occasions, 
    giftIdea = {}, 
    onSubmit, 
    disabled = false, 
    errors 
  } = $props();

</script>

<div class="form-container">
  <Form {title} {onSubmit} {disabled} {errors}>
    <FormInput
      value={giftIdea.name}
      name='name'
      labelText='Name'
      type='text'
      required
    />
    <FormInput
      value={giftIdea.note}
      name='note'
      labelText='Note (optional)'
      type='text'
    />
    {#if occasions.length > 0}
      <fieldset>
        <legend>Occasions (optional)</legend>
        {#each occasions as occasion (occasion.id)}
          <FormInput 
            type='checkbox'
            name='occasionIds'
            labelText={occasion.name}
            value={occasion.id}
            checked={giftIdea.occasionIds?.includes(occasion.id)}
          />
        {/each}
      </fieldset>
    {/if}
    <div class="buttons-container">
      <Button
        onPress={onCancel}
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