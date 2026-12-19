<script>
  import ErrorBox from '../ErrorBox.svelte';

  const { onSubmit, children, disabled = false, errors = [], title, ...rest} = $props();
</script>

<div class='form-container'>
  {#if title}
    <h2 class='form-title'>{title}</h2>
  {/if}
  <form
    {...rest}
    onsubmit={(event) => {
      event.preventDefault();
      
      if (disabled) {
        return;
      }
      
      const formData = new FormData(event.currentTarget);
      onSubmit(formData);
    }}
  >
    {#if errors.length > 0}
      <ErrorBox errorMessages={errors}/>
    {/if}
    <div class="form-contents">
      {@render children?.()}
    </div>
  </form>
</div>

<style>
  .form-container {
    margin: 0;
    padding: var(--gap-normal) var(--gap-large);
    background-color: var(--surface);
    border-radius: var(--rounding);
    box-sizing: border-box;
  }

  .form-title {
    margin: 0;
    margin-bottom: var(--gap-small);
    text-align: left;
  }

  .form-contents {
    display: flex;
    flex-direction: column;
    gap: 1em;
  }

  .error :global(svg) {
    color: var(--warning);
  }
</style>