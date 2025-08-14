<script lang="ts">
  import { onMount } from "svelte";

  let error: Error | null = null;

  onMount(() => {
    // Set up global error handler
    const handleError = (event: ErrorEvent) => {
      error = event.error || new Error(event.message);
      console.error("Error caught by boundary:", error);
    };

    window.addEventListener("error", handleError);
    window.addEventListener("unhandledrejection", (event) => {
      error = new Error(event.reason);
      console.error("Unhandled promise rejection:", error);
    });

    return () => {
      window.removeEventListener("error", handleError);
    };
  });
</script>

{#if error}
  <div class="min-h-screen bg-red-50 flex items-center justify-center p-8">
    <div class="max-w-md mx-auto text-center">
      <div class="text-6xl mb-4">⚠️</div>
      <h1 class="text-2xl font-bold text-red-800 mb-4">Something went wrong</h1>
      <p class="text-red-600 mb-6">
        We encountered an unexpected error. Please try refreshing the page.
      </p>
      <button
        on:click={() => window.location.reload()}
        class="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200"
      >
        Refresh Page
      </button>
      {#if import.meta.env?.DEV}
        <details class="mt-4 text-left">
          <summary class="cursor-pointer text-sm text-red-600"
            >Error Details (Dev)</summary
          >
          <pre
            class="mt-2 text-xs text-red-700 bg-red-100 p-2 rounded overflow-auto">
						{error.message}
						{error.stack}
					</pre>
        </details>
      {/if}
    </div>
  </div>
{:else}
  <slot />
{/if}
