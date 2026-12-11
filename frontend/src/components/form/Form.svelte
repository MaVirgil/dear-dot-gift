<script>
  const { onSubmit, children, disabled = false, errors = [], ...rest} = $props();
</script>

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

<style>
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