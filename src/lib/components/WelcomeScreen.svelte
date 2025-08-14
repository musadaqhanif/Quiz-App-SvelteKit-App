<script lang="ts">
  import { createEventDispatcher } from "svelte";

  const dispatch = createEventDispatcher();

  function handleStart() {
    dispatch("start");
  }
</script>

<div class="h-full w-full flex items-center justify-center p-4">
  <div class="text-center max-w-2xl mx-auto animate-fade-in">
    <div class="mb-6 animate-bounce-in">
      <div class="text-5xl mb-4">🧠</div>
      <h1 class="text-3xl font-bold text-gray-800 mb-3 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent font-serif">
        React Quiz
      </h1>
      <p class="text-base text-gray-600 mb-1 font-sans">Test your React knowledge</p>
      <p class="text-sm text-gray-500 font-mono">15 questions • Multiple choice • Points-based scoring</p>
    </div>

    <div class="space-y-4 animate-slide-up">
      <!-- How it works -->
      <div class="bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow-lg border border-white/30">
        <h2 class="text-lg font-semibold text-gray-700 mb-3 font-serif">How it works:</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div class="text-center">
            <div class="text-2xl mb-1">📝</div>
            <p class="text-gray-600 font-sans">Answer questions</p>
          </div>
          <div class="text-center">
            <div class="text-2xl mb-1">⏭️</div>
            <p class="text-gray-600 font-sans">Skip if unsure</p>
          </div>
          <div class="text-center">
            <div class="text-2xl mb-1">🏆</div>
            <p class="text-gray-600 font-sans">Earn points</p>
          </div>
        </div>
      </div>

      <!-- Features -->
      <div class="bg-white/80 backdrop-blur-sm rounded-xl p-4 shadow-md border border-white/20">
        <h2 class="text-base font-semibold text-gray-700 mb-2 font-serif">Features:</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-gray-600">
          <div class="flex items-center gap-1">
            <span class="text-green-500">✓</span>
            <span class="font-sans">Progress tracking</span>
          </div>
          <div class="flex items-center gap-1">
            <span class="text-green-500">✓</span>
            <span class="font-sans">Question navigation</span>
          </div>
          <div class="flex items-center gap-1">
            <span class="text-green-500">✓</span>
            <span class="font-sans">Real-time scoring</span>
          </div>
          <div class="flex items-center gap-1">
            <span class="text-green-500">✓</span>
            <span class="font-sans">Detailed results</span>
          </div>
        </div>
      </div>

      <!-- Start Button -->
      <button
        on:click={handleStart}
        class="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold py-3 px-6 rounded-xl text-base shadow-lg transform hover:scale-105 transition-all duration-200 animate-pulse font-sans"
      >
        🚀 Start Quiz
      </button>
    </div>
  </div>
</div>
