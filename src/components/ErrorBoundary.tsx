import { Component, type ErrorInfo, type ReactNode } from 'react';
import { RefreshCw, AlertTriangle } from 'lucide-react';

interface ErrorBoundaryProps {
    children: ReactNode;
}

interface ErrorBoundaryState {
    hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
    constructor(props: ErrorBoundaryProps) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError(): ErrorBoundaryState {
        return { hasError: true };
    }

    componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error('Unhandled error caught by ErrorBoundary:', error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen flex items-center justify-center bg-background text-foreground px-6">
                    <div className="max-w-md text-center">
                        <div className="w-20 h-20 rounded-full bg-destructive/10 flex items-center justify-center mx-auto mb-8">
                            <AlertTriangle size={36} className="text-destructive" />
                        </div>
                        <h1 className="text-2xl font-black mb-3">حدث خطأ غير متوقع / Something went wrong</h1>
                        <p className="text-muted-foreground font-medium mb-8">
                            نأسف على الإزعاج، حاول إعادة تحميل الصفحة. / Sorry for the inconvenience, please try reloading the page.
                        </p>
                        <button
                            onClick={() => window.location.reload()}
                            className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-white rounded-2xl font-black shadow-xl shadow-primary/20"
                        >
                            <RefreshCw size={18} />
                            إعادة تحميل / Reload
                        </button>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}
