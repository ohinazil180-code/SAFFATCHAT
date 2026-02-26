import { AlertCircle, RefreshCw } from "lucide-react";

const ChatError = ({ message, onRetry }) => {
    return (
        <div className="h-[93vh] flex flex-col items-center justify-center p-6 bg-base-100">
            <div className="flex flex-col items-center max-w-md w-full text-center space-y-4">
                <div className="p-4 bg-error/10 rounded-full">
                    <AlertCircle className="size-12 text-error" />
                </div>
                <h2 className="text-2xl font-bold text-base-content">Connection Failed</h2>
                <p className="text-base-content/70">
                    {message || "We encountered an issue while trying to connect to the chat service."}
                </p>
                <button
                    onClick={onRetry}
                    className="btn btn-primary btn-wide gap-2 mt-4"
                >
                    <RefreshCw className="size-4" />
                    Try Again
                </button>
            </div>
        </div>
    );
};

export default ChatError;
