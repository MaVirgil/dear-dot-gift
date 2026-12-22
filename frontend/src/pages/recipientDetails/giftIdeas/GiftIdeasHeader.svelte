<script>
  import Modal from "../../../components/Modal.svelte";
  import Button from "../../../components/Button.svelte";
  import AddGiftIdeaForm from "./GiftIdeaForm.svelte";
  import { userData } from "../../../stores/userDataStore.js";

  let { 
    currentTab,
    onChangeTab,
    onAddPress
  } = $props();

</script>

<div class="container">
  <div class="tab-segment">
    <h3 class="title">Gift Ideas</h3>
    <div class="tabs" role="tablist">
      <button
        role='tab'
        class="tab {currentTab === 'open' ? 'active' : ''}"
        aria-selected={currentTab === 'open' ? 'true' : 'false'}
        onclick={() => onChangeTab('open')}
      >
        Open
      </button>
      <button
        role='tab'
        class="tab {currentTab === 'open' ? '' : 'active'}"
        aria-selected={currentTab === 'open' ? 'false' : 'true'}
        onclick={() => onChangeTab('given')}
      >
        Given
    </button>
    </div>
  </div>
  <Button variant='minimal' onPress={onAddPress}>+ Add idea</Button>
</div>

<style>
  .container {
    max-width: 800px;
    width: 100%;
    margin-top: var(--gap-large);
    margin-bottom: var(--gap-normal);
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0;
  }

  .tab-segment {
    display: flex;
    align-items: center;
    gap: var(--gap-normal)
  }

  .tabs {
    margin: 0;
    padding: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--gap-small);
  }

  .tab {
    cursor: pointer;
    background-color: unset;
    border: unset;
    padding: unset;
    margin: unset;
    font: inherit;
    color: inherit;
    text-align: inherit;
    margin: 0;
    padding: 0;
  }

  .tab.active {
    text-decoration: 2px underline;
    text-decoration-color: var(--primary);
  }

  .title {
    margin: 0;
    padding: 0;
  }
</style>