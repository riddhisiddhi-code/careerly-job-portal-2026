import { Component, type ErrorInfo, type ReactNode } from 'react';

export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error, _info: ErrorInfo) {
    // Avoid exposing implementation details in the user-facing fallback.
    if (import.meta.env.DEV) console.error('Application rendering failed.', error);
  }

  render() {
    if (this.state.failed) {
      return <main className="not-found" role="alert"><div className="eyebrow">CAREERLY</div><h1>Something went wrong.</h1><p>Please reload the page or return to the homepage.</p><div className="not-found-actions"><button className="button button-light" onClick={() => window.location.reload()}>Reload page</button><a className="button button-primary" href="/">Back to home</a></div></main>;
    }
    return this.props.children;
  }
}
