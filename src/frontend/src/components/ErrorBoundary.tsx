import { Component, type ErrorInfo, type ReactNode } from "react";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
  /** Optional compact mode — renders a smaller inline error card instead of full-screen */
  compact?: boolean;
}

interface State {
  hasError: boolean;
}

export default class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(_error: Error): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // Never expose raw error.message in the DOM — only report it internally
    if (typeof window !== "undefined" && "reportError" in window) {
      window.reportError?.(error);
    }
    if (import.meta.env.DEV) {
      console.error("[ErrorBoundary]", error, info.componentStack);
    }
  }

  handleReset = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback;

      if (this.props.compact) {
        return (
          <div className="flex items-center justify-center h-full w-full p-8">
            <div className="flex flex-col items-center gap-3 text-center max-w-[280px]">
              <div className="w-9 h-9 rounded-xl bg-muted flex items-center justify-center flex-shrink-0">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M10 6v5M10 14h.01"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    className="text-muted-foreground"
                  />
                  <circle
                    cx="10"
                    cy="10"
                    r="8"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="text-muted-foreground"
                  />
                </svg>
              </div>
              <div className="space-y-1">
                <p className="text-[13px] font-medium text-foreground">
                  Something went wrong
                </p>
                <p className="text-[12px] text-muted-foreground">
                  This section encountered an error.
                </p>
              </div>
              <button
                type="button"
                onClick={this.handleReset}
                className="text-[12px] text-primary hover:text-primary/80 transition-colors duration-150 underline underline-offset-4"
              >
                Try again
              </button>
            </div>
          </div>
        );
      }

      return (
        <div
          className="min-h-screen flex items-center justify-center bg-background"
          style={{ opacity: 1, transition: "opacity 150ms ease" }}
        >
          <div className="flex flex-col items-center gap-4 text-center max-w-sm px-6">
            <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center">
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M10 6v5M10 14h.01"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className="text-muted-foreground"
                />
                <circle
                  cx="10"
                  cy="10"
                  r="8"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="text-muted-foreground"
                />
              </svg>
            </div>
            <div className="space-y-1">
              <h2 className="text-base font-semibold text-foreground">
                Something went wrong
              </h2>
              <p className="text-sm text-muted-foreground">
                Try refreshing the page. If the issue persists, contact support.
              </p>
            </div>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="text-sm text-primary underline underline-offset-4 hover:opacity-80 transition-opacity duration-150"
            >
              Refresh the page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
