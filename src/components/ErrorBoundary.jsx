import { Component } from "react";

export default class ErrorBoundary extends Component {
  state = { error: null, tick: 0 };

  static getDerivedStateFromError(error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <div className="page">
          <div className="wrap not-found">
            <p className="eyebrow">Something dimmed</p>
            <h1>The page did not come up.</h1>
            <button
              className="btn"
              type="button"
              onClick={() => this.setState({ error: null, tick: this.state.tick + 1 })}
            >
              Try again
            </button>
          </div>
        </div>
      );
    }

    return <div key={this.state.tick}>{this.props.children}</div>;
  }
}
