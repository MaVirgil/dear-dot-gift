<script>
  const { onPress, variant = 'default', children, ...rest } = $props();

</script>

<button {...rest} class={variant} onclick={onPress}>
  {@render children()}
</button>

<style>
  button {
    border: 1px solid;
    border-color: var(--surface-border);
    height: 30px;
    background-color: var(--surface-content);
    padding-inline: var(--gap-normal);
    border-radius: var(--rounding);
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
</style>