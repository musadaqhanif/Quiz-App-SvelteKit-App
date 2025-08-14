<script lang="ts">
  export let size: "sm" | "md" | "lg" = "md";
  export let color: "primary" | "secondary" | "white" = "primary";

  const sizeClasses = {
    sm: "h-4 w-4",
    md: "h-8 w-8",
    lg: "h-16 w-16",
  };

  const colorClasses = {
    primary: "border-indigo-600",
    secondary: "border-gray-600",
    white: "border-white",
  };
</script>

<div
  class="animate-spin rounded-full border-2 border-t-transparent {sizeClasses[
    size
  ]} {colorClasses[color]}"
  role="status"
  aria-label="Loading"
>
  <span class="sr-only">Loading...</span>
</div>
