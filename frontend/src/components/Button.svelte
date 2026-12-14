<script>
  const { onPress, variant = 'default', children, ...rest } = $props();

</script>

<button {...rest} class={variant} onclick={onPress}>
  <p class="btn-label">{@render children()}</p>
</button>

<style>
  button {
    border: 1px solid;
    border-color: var(--surface-border);
    height: 43px;
    background-color: var(--surface-content);
    padding-inline: var(--gap-normal);
    border-radius: var(--rounding);
  }

  .btn-label {
    margin: 0;
    color: var(--text);
    font-size: var(--font-size);
  }

  button:hover:not(:disabled) {
    background-color: var(--surface-hover);
  }

  button.primary {
    border-color: var(--primary-border);
    background-color: var(--primary);
  }

  button.primary:hover:not(:disabled) {
    background-color: var(--primary-hover);
  }

  button.danger {
    border-color: var(--danger-border);
    background-color: var(--danger);
  }

  button.danger:hover:not(:disabled) {
    background-color: var(--danger-hover);
  }

  button.minimal {
    border: unset;
    background-color: unset;
    margin: 0;
    padding: 0;
    height: unset;
    cursor: pointer;
    .btn-label {
      color: var(--primary);
    }
  }

  button.minimal:hover:not(:disabled) {
    background-color: unset;
    .btn-label {
      color: var(--primary-hover);
    }
  }
</style>