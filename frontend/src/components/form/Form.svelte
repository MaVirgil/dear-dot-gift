<script>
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
    <div class="error-container">
      {#each errors as error}
      <p>{error.description}</p>
      {/each}
    </div>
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
    /* border: 2px solid var(--surface-border); */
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
  .error-container {
    border-radius: 4px;
    background-color: rgb(179, 41, 41);
    padding: 0.2em 0.4em;
    p {
      color: var(--text-h);
      font-size: small;
      text-align: left;
    }
    p::before {
      content: '• ';
    }
  }
</style>