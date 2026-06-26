<script lang="ts">
  import type { Snippet, HTMLAttributes } from 'svelte/elements';
  import { useOnSubmit } from './useOnSubmit.svelte.js';

  interface Props extends Omit<HTMLAttributes<HTMLFormElement>, 'onsubmit'> {
    formId: string;
    endpoint?: string;
    successMessage?: string;
    onSuccess?: (data: unknown) => void;
    onError?: (error: unknown) => void;
    children?: Snippet;
  }

  let {
    formId,
    endpoint,
    successMessage,
    onSuccess,
    onError,
    children,
    ...formProps
  }: Props = $props();

  const form = useOnSubmit({ formId, endpoint, onSuccess, onError });
</script>

{#if form.isSuccess && successMessage}
  <p class="onsubmit-success">{successMessage}</p>
{:else}
  <form onsubmit={form.handleSubmit} aria-busy={form.isLoading || undefined} {...formProps}>
    {@render children?.()}
    {#if form.error}
      <p class="onsubmit-error-message" role="alert">{form.error}</p>
    {/if}
  </form>
{/if}
