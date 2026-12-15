<script>
  let { labelText, name, bindValue = $bindable(), type = 'text', ...rest } = $props();
  const id = $props.id();
</script>

<div class='input-container {type}'>
  {#if labelText}
    <label for='{id}-input'>{labelText}</label>  
  {/if}
  {#if type === 'checkbox'}
      <input
      {...rest}
      id="{id}-input"
      type='checkbox'
      name={name}
      bind:checked={bindValue}
      class="checkbox"
    />
  {:else}
    <input
      {...rest}
      id="{id}-input"
      type={type}
      name={name}
      bind:value={bindValue}
    />
  {/if}
</div>

<style>
  .input-container {
    display: flex;
    flex-direction: column;
    gap: var(--gap-tiny);
  }

  .input-container.checkbox {
    flex-direction: row-reverse;
    justify-content: flex-end;
    align-items: center;
    gap: var(--gap-small);
  }

  label {
    color: var(--text);
    text-align: left;
  }
  input {
    margin: 0;
    border: 1px solid var(--surface-border);
    height: 37px;
    background-color: var(--surface-content);
    padding-inline: var(--gap-normal);
    border-radius: var(--rounding);
  }

  input.checkbox {
    width: 37px;
    height: 37px;
  }
</style>