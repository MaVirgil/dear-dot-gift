<script>
  import { link } from "svelte-routing";
  const { href, children } = $props();
</script>

{#if href}
  <a href={href} use:link class="section link-wrapper">
    {@render children?.()}
  </a>
{:else}
  <div class="section">
    {@render children?.()}
  </div>
{/if}

<style>
  .section {
    display: flex;
    justify-content: space-between;
    padding: var(--gap-normal);
  }
  .link-wrapper {
    color: inherit;
  }
</style>