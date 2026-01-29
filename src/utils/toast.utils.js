import toast from "react-hot-toast";

export const notify = {
    success: (message, options = {}) => {
        return toast.success(message, {
            duration: 3000,
            position: "top-center",
            ...options,
        });
    },
    error: (error, options = {}) => {
        const message = error instanceof Error
            ? error.message
            : typeof error === "string"
                ? error
                : "Something went wrong. Please try again.";

        return toast.error(message, {
            duration: 4000,
            position: "top-center",
            ...options,
        });
    },
    loading: (message, options = {}) => {
        return toast.loading(message, {
            position: "top-center",
            ...options,
        });
    },
    dismiss: (toastId) => {
        toast.dismiss(toastId);
    },
    promise: (promise, messages = {}, options = {}) => {
        return toast.promise(
            promise,
            {
                loading: messages.loading || "Loading...",
                success: messages.success || "Operation successful",
                error: messages.error || "Operation failed",
            },
            {
                position: "top-center",
                ...options,
            }
        );
    },
    custom: (content, options = {}) => {
        return toast(content, options);
    }
};
