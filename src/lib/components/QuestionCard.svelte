<script lang="ts">
  import { createEventDispatcher } from "svelte";
  import { fade, fly } from "svelte/transition";
  import { quintOut } from "svelte/easing";
  import type { Question } from "$lib/types/quiz";

  export let question: Question;
  export let direction: "left" | "right";
  export let canGoPrevious: boolean;
  export let canGoNext: boolean;
  export let isAnswered: boolean;
  export let isSkipped: boolean;

  const dispatch = createEventDispatcher();

  let selectedOption: number | null = null;
  let showAnswer = false;

  function handleAnswer(optionIndex: number) {
    if (isAnswered || isSkipped) return;

    selectedOption = optionIndex;
    showAnswer = true;

    setTimeout(() => {
      dispatch("answer", optionIndex);
    }, 1000);
  }

  function handleSkip() {
    if (isAnswered || isSkipped) return;
    dispatch("skip");
  }

  function handlePrevious() {
    if (canGoPrevious) {
      dispatch("previous");
    }
  }

  function handleNext() {
    if (canGoNext) {
      dispatch("next");
    }
  }

  function getOptionClass(optionIndex: number) {
    if (!showAnswer) {
      return "hover:bg-indigo-50 hover:border-indigo-300 cursor-pointer";
    }

    if (optionIndex === question.correctOption) {
      return "bg-green-100 border-green-500 text-green-800";
    }

    if (
      selectedOption === optionIndex &&
      optionIndex !== question.correctOption
    ) {
      return "bg-red-100 border-red-500 text-red-800";
    }

    return "bg-gray-50 border-gray-200 text-gray-600";
  }
</script>

<div class="w-full">
  <div
    class="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg border border-white/40 p-5 animate-scale-in"
    in:fly={{
      x: direction === "right" ? 300 : -300,
      duration: 400,
      easing: quintOut,
    }}
    out:fly={{
      x: direction === "right" ? -300 : 300,
      duration: 400,
      easing: quintOut,
    }}
  >
    <!-- Question Header -->
    <div class="text-center mb-5">
      <div
        class="inline-flex items-center px-3 py-1.5 rounded-full bg-indigo-100 text-indigo-800 text-xs font-medium mb-3 font-mono"
      >
        <span class="mr-1.5">💡</span>
        Question {question.id}
        <span class="ml-1.5 px-1.5 py-0.5 bg-indigo-200 rounded-full text-xs">
          {question.points} pts
        </span>
      </div>

      <h2 class="text-lg md:text-xl font-bold text-gray-800 leading-relaxed max-w-xl mx-auto font-serif">
        {question.question}
      </h2>
    </div>

    <!-- Options -->
    <div class="space-y-2.5 mb-5">
      {#each question.options as option, index}
        <button
          class="w-full p-3 text-left rounded-lg border-2 transition-all duration-200 text-sm font-medium {getOptionClass(
            index
          )}"
          on:click={() => handleAnswer(index)}
          disabled={isAnswered || isSkipped}
        >
          <div class="flex items-center">
            <span
              class="w-7 h-7 rounded-full bg-indigo-100 text-indigo-600 font-bold text-xs flex items-center justify-center mr-2.5 font-mono"
            >
              {String.fromCharCode(65 + index)}
            </span>
            <span class="text-sm font-sans">{option}</span>
          </div>
        </button>
      {/each}
    </div>

    <!-- Action Buttons -->
    <div class="flex flex-col sm:flex-row gap-2.5 justify-center items-center">
      {#if canGoPrevious}
        <button
          on:click={handlePrevious}
          class="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-lg transition-colors duration-200 flex items-center text-xs font-sans"
        >
          <span class="mr-1.5">←</span>
          Previous
        </button>
      {/if}

      {#if !isAnswered && !isSkipped}
        <button
          on:click={handleSkip}
          class="px-4 py-2 bg-yellow-100 hover:bg-yellow-200 text-yellow-800 font-medium rounded-lg transition-colors duration-200 flex items-center text-xs font-sans"
        >
          <span class="mr-1.5">⏭️</span>
          Skip Question
        </button>
      {/if}

      {#if canGoNext && (isAnswered || isSkipped)}
        <button
          on:click={handleNext}
          class="px-4 py-2 bg-indigo-100 hover:bg-indigo-200 text-indigo-700 font-medium rounded-lg transition-colors duration-200 flex items-center text-xs font-sans"
        >
          Next
          <span class="ml-1.5">→</span>
        </button>
      {/if}
    </div>

    <!-- Status Indicators -->
    {#if isAnswered || isSkipped}
      <div class="mt-3 text-center">
        {#if isAnswered}
          <div
            class="inline-flex items-center px-3 py-1.5 rounded-full bg-green-100 text-green-800 text-xs font-medium font-sans"
          >
            <span class="mr-1.5">✅</span>
            Question answered
          </div>
        {:else if isSkipped}
          <div
            class="inline-flex items-center px-3 py-1.5 rounded-full bg-yellow-100 text-yellow-800 text-xs font-medium font-sans"
          >
            <span class="mr-1.5">⏭️</span>
            Question skipped
          </div>
        {/if}
      </div>
    {/if}
  </div>
</div>
