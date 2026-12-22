<script>
  import ErrorBox from "./ErrorBox.svelte";
  import Button from "./Button.svelte";

  const { 
    confirmationMessage,
    confirmationDescription,
    errorMessages,
    onConfirm,
    onCancel,
    disabled,
  } = $props();
</script>

{#if errorMessages.length > 0}
  <ErrorBox {errorMessages}/>
{/if}

<div class="delete-confirmation">
  <h2>{confirmationMessage}</h2>
  <p class="delete-warning-description">
    {confirmationDescription}
  </p>
  <div class="delete-confirmation-buttons">
    <Button onPress={onCancel} {disabled}>
      Cancel
    </Button>
    <Button
      variant='danger' 
      onPress={onConfirm}
      {disabled}
    >
      {disabled ? 'Confirming...' : 'Confirm'}
    </Button>
  </div>
</div>

<style>
  .delete-warning-description {
    color: var(--text-de-emph);
  }

  .delete-confirmation-buttons {
    display: flex;
    justify-content: space-between;
  }
</style>