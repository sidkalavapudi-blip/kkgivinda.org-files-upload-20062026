import React, { ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RotateCw, Home } from 'lucide-react';

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<Props, State> {
  public override state: State = {
    hasError: false,
    error: null
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public override componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error caught by boundary:', error, errorInfo);
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.href = window.location.origin;
  };

  public override render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-stone-50 flex items-center justify-center p-6 text-stone-800 font-sans" id="error-boundary-ui">
          <div className="max-w-md w-full bg-white border border-stone-200 shadow-xl rounded-2xl p-8 text-center">
            <div className="w-16 h-16 bg-red-50 border border-red-200 text-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <AlertTriangle className="w-8 h-8" />
            </div>
            
            <h1 className="font-serif text-2xl font-extrabold text-amber-950 mb-3 tracking-tight">
              An unexpected error occurred
            </h1>
            
            <p className="text-stone-600 text-sm leading-relaxed mb-6">
              Our digital platform encountered a temporary script exception. This can occur due to unstable networks or cached file versions.
            </p>

            {this.state.error && (
              <div className="bg-stone-100 p-3 rounded-xl border border-stone-200 text-[11px] font-mono text-stone-500 text-left mb-6 max-h-32 overflow-auto select-all leading-relaxed">
                <strong>Error:</strong> {this.state.error.message}
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => window.location.reload()}
                className="flex-1 py-2.5 bg-amber-950 hover:bg-amber-900 text-white font-bold text-xs uppercase rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-sm"
              >
                <RotateCw className="w-4 h-4 text-amber-400" />
                <span>Reload Page</span>
              </button>
              
              <button
                onClick={this.handleReset}
                className="flex-1 py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-700 hover:text-stone-900 border border-stone-200 font-bold text-xs uppercase rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Home className="w-4 h-4 text-stone-500" />
                <span>Return Home</span>
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

