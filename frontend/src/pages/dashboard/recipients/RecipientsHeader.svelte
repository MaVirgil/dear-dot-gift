<script>
  import Button from "../../../components/Button.svelte";

  const { onAddPress, recipients } = $props();
</script>

<div class="header-container">
  <h3 class='section-header'>people</h3>
    <Button variant='minimal' onPress={onAddPress}>
      + add person
    </Button>
</div>

<style>
  .section-header {
    margin: 0;
  }

  .header-container {
    margin: var(--gap-large) 0 var(--gap-normal) 0;
    padding-inline: var(--gap-tiny);
    display: flex;
    justify-content: space-between;
    align-items: end;
  }
</style>