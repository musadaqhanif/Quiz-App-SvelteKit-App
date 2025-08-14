<script lang="ts">
  import { createEventDispatcher } from "svelte";
  import { fly } from "svelte/transition";
  import type { QuizState } from "$lib/types/quiz";

  export let current: number;
  export let total: number;
  export let attempted: number;
  export let quizState: QuizState;

  const dispatch = createEventDispatcher();

  function goToQuestion(index: number) {
    dispatch("goToQuestion", index);
  }

  function getQuestionStatus(questionId: number) {
    if (quizState.answeredQuestions.has(questionId)) {
      return "answered";
    } else if (quizState.skippedQuestions.has(questionId)) {
      return "skipped";
    } else {
      return "unanswered";
    }
  }

  function getQuestionClass(questionId: number, index: number) {
    const status = getQuestionStatus(questionId);
    const isCurrent = index === current - 1;

    let baseClass =
      "w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium transition-all duration-200 cursor-pointer hover:scale-110";

    if (isCurrent) {
      return `${baseClass} bg-indigo-600 text-white ring-2 ring-indigo-300`;
    }

    switch (status) {
      case "answered":
        return `${baseClass} bg-green-500 text-white`;
      case "skipped":
        return `${baseClass} bg-yellow-500 text-white`;
      default:
        return `${baseClass} bg-gray-200 text-gray-600 hover:bg-gray-300`;
    }
  }
</script>

<div class="space-y-3">
  <!-- Progress Bar -->
  <div class="space-y-2">
    <div class="flex justify-between text-xs text-gray-600 font-mono">
      <span>Progress</span>
      <span>{attempted} of {total} attempted</span>
    </div>
    <div class="w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
      <div
        class="bg-gradient-to-r from-indigo-500 to-purple-500 h-full rounded-full transition-all duration-500 ease-out"
        style="width: {(attempted / total) * 100}%"
      />
    </div>
    <div class="text-xs text-gray-500 text-center font-mono">
      Current: Question {current}
    </div>
  </div>

  <!-- Question Navigation -->
  <div class="space-y-2">
    <h4 class="text-xs font-medium text-gray-700 text-center font-serif">
      Questions
    </h4>
    <div class="grid grid-cols-4 sm:grid-cols-6 gap-1.5 justify-items-center">
      {#each quizState.questions as question, index}
        <button
          class={getQuestionClass(question.id, index)}
          on:click={() => goToQuestion(index)}
          title="Question {index + 1}"
        >
          {index + 1}
        </button>
      {/each}
    </div>
  </div>

  <!-- Legend -->
  <div class="space-y-1.5 text-xs text-gray-600">
    <div class="flex items-center justify-center gap-2">
      <div class="flex items-center gap-1">
        <div class="w-1.5 h-1.5 rounded-full bg-gray-200" />
        <span class="font-mono">Unanswered</span>
      </div>
      <div class="flex items-center gap-1">
        <div class="w-1.5 h-1.5 rounded-full bg-green-500" />
        <span class="font-mono">Answered</span>
      </div>
    </div>
    <div class="flex items-center justify-center gap-2">
      <div class="flex items-center gap-1">
        <div class="w-1.5 h-1.5 rounded-full bg-yellow-500" />
        <span class="font-mono">Skipped</span>
      </div>
      <div class="flex items-center gap-1">
        <div class="w-1.5 h-1.5 rounded-full bg-indigo-600" />
        <span class="font-mono">Current</span>
      </div>
    </div>
  </div>
</div>
