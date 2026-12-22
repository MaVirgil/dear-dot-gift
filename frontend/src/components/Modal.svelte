<script>
	let { onClose, children, closable = true, ...rest } = $props();

	let dialog = $state(); // HTMLDialogElement

  $effect(() => dialog.showModal());
</script>

<dialog
  class="modal-dialog"
  bind:this={dialog}
  onclose={onClose}
  closedby='{closable ? 'any' : 'none'}'
  onclick={(e) => {
    if (e.target === dialog) {
      if (!closable) {
        return;
      }
      onClose();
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