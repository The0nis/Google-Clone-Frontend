import type { ReactNode, ErrorInfo } from "react";
import { Component } from "react";

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    // Log the error to an external service or handle it appropriately
    console.error("Error caught in ErrorBoundary:", error, errorInfo);
    // You can also log the error to an error reporting service
  }
  // eslint-disable-next-line @typescript-eslint/promise-function-async
  render() {
    if (this.state.hasError) {
      return (
        <div
          className={
            "w-full h-screen bg-transparent h-full flex flex-col items-center justify-center text-center p-4"
          }
        >
          <h1 className={"text-2xl font-bold mb-4"}>
            {"Oops! Something went wrong."}
          </h1>

          <img
            src={"/src/assets/error.svg"}
            alt={"error"}
            className={"w-1/2 h-1/2 mb-4"}
          />
          <p className={"text-lg mb-4"}>
            {"We are sorry for the inconvenience. Please try again later."}
          </p>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
