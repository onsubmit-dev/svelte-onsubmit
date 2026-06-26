const DEFAULT_ENDPOINT = 'https://onsubmit.dev/f';
export function useOnSubmit({ formId, endpoint = DEFAULT_ENDPOINT, onSuccess, onError, }) {
    let isLoading = $state(false);
    let isSuccess = $state(false);
    let error = $state(null);
    let data = $state(null);
    function reset() {
        isLoading = false;
        isSuccess = false;
        error = null;
        data = null;
    }
    async function handleSubmit(e) {
        e.preventDefault();
        const form = e.currentTarget;
        isLoading = true;
        error = null;
        const url = `${endpoint}/${formId}`;
        const formData = new FormData(form);
        const hasFiles = [...formData.values()].some((v) => v instanceof File && v.size > 0);
        try {
            const res = await fetch(url, {
                method: 'POST',
                ...(hasFiles
                    ? { body: formData }
                    : {
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(Object.fromEntries(formData)),
                    }),
            });
            const responseData = await res.json();
            data = responseData;
            if (responseData.redirect) {
                window.location.href = responseData.redirect;
                return;
            }
            if (res.ok) {
                isSuccess = true;
                onSuccess?.(responseData);
            }
            else {
                const errorMessage = responseData.error ?? 'Submission failed. Please try again.';
                error = errorMessage;
                onError?.(responseData);
            }
        }
        catch (err) {
            error = 'Network error. Please try again.';
            onError?.(err);
        }
        finally {
            isLoading = false;
        }
    }
    return {
        get isLoading() {
            return isLoading;
        },
        get isSuccess() {
            return isSuccess;
        },
        get error() {
            return error;
        },
        get data() {
            return data;
        },
        handleSubmit,
        reset,
    };
}
