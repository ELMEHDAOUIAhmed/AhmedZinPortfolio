import { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
    children: ReactNode;
}

interface State {
    hasError: boolean;
    error: Error | null;
}

class ErrorBoundary extends Component<Props, State> {
    public state: State = {
        hasError: false,
        error: null,
    };

    public static getDerivedStateFromError(error: Error): State {
        return { hasError: true, error };
    }

    public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error('Uncaught error in ErrorBoundary:', error, errorInfo);
    }

    public render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen flex items-center bg-paper text-ink p-6">
                    <div className="max-w-md w-full mx-auto border-t border-ink pt-6 space-y-4">
                        <h2 className="text-2xl font-bold tracking-tight">Something went wrong</h2>
                        <p className="text-ink-soft text-sm">
                            An unexpected error occurred while loading this section.
                        </p>
                        {this.state.error && (
                            <pre className="text-xs border border-rule p-3 overflow-x-auto font-mono text-accent">
                                {this.state.error.message}
                            </pre>
                        )}
                        <button
                            onClick={() => window.location.reload()}
                            className="bg-ink text-paper hover:bg-accent px-5 py-2.5 text-sm font-medium transition-colors"
                        >
                            Reload page
                        </button>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
