import { Component, type ErrorInfo, type ReactNode } from 'react';
import { ErrorState } from './States';

interface State {
  error: Error | null;
}

export class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Drinkit UI error', error, info.componentStack);
  }

  render() {
    if (this.state.error) {
      return (
        <ErrorState
          message="This page hit an unexpected error. Your cart is safe."
          onRetry={() => this.setState({ error: null })}
        />
      );
    }
    return this.props.children;
  }
}
