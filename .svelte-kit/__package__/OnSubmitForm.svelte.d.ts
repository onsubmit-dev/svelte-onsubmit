import type { Snippet, HTMLAttributes } from 'svelte/elements';
interface Props extends Omit<HTMLAttributes<HTMLFormElement>, 'onsubmit'> {
    formId: string;
    endpoint?: string;
    successMessage?: string;
    onSuccess?: (data: unknown) => void;
    onError?: (error: unknown) => void;
    children?: Snippet;
}
declare const OnSubmitForm: import("svelte").Component<Props, {}, "">;
type OnSubmitForm = ReturnType<typeof OnSubmitForm>;
export default OnSubmitForm;
//# sourceMappingURL=OnSubmitForm.svelte.d.ts.map