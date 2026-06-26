export interface UseOnSubmitOptions {
    formId: string;
    endpoint?: string;
    onSuccess?: (data: unknown) => void;
    onError?: (error: unknown) => void;
}
export declare function useOnSubmit({ formId, endpoint, onSuccess, onError, }: UseOnSubmitOptions): {
    readonly isLoading: boolean;
    readonly isSuccess: boolean;
    readonly error: string | null;
    readonly data: unknown;
    handleSubmit: (e: Event) => Promise<void>;
    reset: () => void;
};
//# sourceMappingURL=useOnSubmit.svelte.d.ts.map