<script>
  import { link } from 'svelte-routing';
  import ArrowLeftIcon from 'phosphor-svelte/lib/ArrowLeftIcon'
  import Button from '../../../components/Button.svelte';

  const { recipient, onDeletePress, onEditPress } = $props();
</script>

<div class="container">
  <div class="back-container">
    <a class='back-anchor' href='/dashboard' use:link>
      <span class='back-icon'>
        <ArrowLeftIcon weight='light' />
      </span>
      <span class="back-text">Back</span>
    </a>
  </div>
  <div class="person-container">
    <h2>{recipient.name}</h2>
    <div class="options-container">
      <Button variant='danger' onPress={onDeletePress}>
        Delete
      </Button>
      <Button onPress={onEditPress}>Edit</Button>
    </div>
  </div>
</div>

<style>
  .container {
    max-width: 800px;
    width: 100%;
    display: flex;
    flex-direction: column;
    margin: 0;
    margin-top: var(--gap-large);
    padding: 0;
  }

  .back-container {
    display: flex;
    width: 100%;
    justify-content: flex-start;
  }

  .back-anchor {
    color: var(--text-de-emph);
    font-weight: normal;
    display: inline-flex;
    align-items: center;
    gap: var(--gap-tiny);
  }

  .back-icon :global(svg) {
    display: block;
  }

  .person-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .options-container {
    display: flex;
    justify-content: space-between;
    margin: 0;
    padding: 0;
    gap: var(--gap-small);
  }
</style>