import { Component } from "react";
export default class ErrorBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (
      <main className="container section tb-flow">
        <h1>We couldn’t load this page.</h1>
        <p>Check your connection and try again.</p>
        <button className="btn btn-primary" onClick={() => location.reload()}>
          Retry
        </button>{" "}
        <a className="tb-link" href="/">
          Home
        </a>
      </main>
    ) : (
      this.props.children
    );
  }
}
