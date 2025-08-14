<script lang="ts">
  import "../app.css";
  import ErrorBoundary from "$lib/components/ErrorBoundary.svelte";
</script>

<ErrorBoundary>
  <main class="h-screen w-screen overflow-hidden">
    <slot />
  </main>
</ErrorBoundary>
