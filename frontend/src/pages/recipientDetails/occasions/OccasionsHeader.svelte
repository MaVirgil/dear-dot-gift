<script>
  import Button from "../../../components/Button.svelte";

  const { onAddPress } = $props();
</script>

<div class="occasions-header-container">
  <h3 class="occasions-header">Occasions</h3>
  <Button variant='minimal' onPress={onAddPress}>+ Add Occasion</Button>
</div>

<style>
  .occasions-header-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .occasions-header {
    margin: 0;
  }
</style>