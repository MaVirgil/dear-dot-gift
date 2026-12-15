<script>
	let { showModal = $bindable(), children, ...rest } = $props();

	let dialog = $state(); // HTMLDialogElement

	$effect(() => {
		if (showModal) {
      dialog.showModal();
    } else {
      dialog.close();
    }
	});
</script>

<dialog
  class="modal-dialog"
  bind:this={dialog}
  onclose={() => showModal = false}
  onclick={(e) => {
    if (e.target === dialog) {
      dialog.close();
    }
  }}
>
  <div class="content-container">
    {@render children?.()}
  </div>
</dialog>

<style>
  .modal-dialog {
    margin-top: 15svh;
		max-width: 800px;
    background-color: var(--surface);
    border-radius: var(--rounding);
    border: 1px solid var(--surface-border);
		padding: 0;
	}
  
	.modal-dialog::backdrop {
    background: rgba(0, 0, 0, 0.3);
	}
  
	.modal-dialog > .content-container {
		padding: 1em;
	}
</style>