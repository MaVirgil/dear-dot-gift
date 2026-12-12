<script>
  let { labelText, name, bindValue = $bindable(), type = 'text', ...rest } = $props();
  const id = $props.id();
</script>

<div class='input-container'>
  {#if labelText}
    <label for='{id}-input'>{labelText}</label>  
  {/if}
  <input
    {...rest}
    id="{id}-input"
    type={type}
    name={name}
    bind:value={bindValue}
  />
</div>

<style>
  .input-container {
    display: flex;
    flex-direction: column;
    gap: var(--gap-tiny);
  }
  label {
    color: var(--text);
    text-align: left;
  }
  input {
    border: 1px solid var(--surface-border);
    height: 30px;
    background-color: var(--surface-content);
    padding-inline: var(--gap-normal);
    border-radius: var(--rounding);
  }
</style>