import { Component, type ReactNode } from 'react';

type Props = { name: string; children: ReactNode };
type State = { failed: boolean };


export default class RemoteBoundary extends Component<Props, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch(error: Error) {
    console.error(`Remote "${this.props.name}" failed to load`, error);
  }

  render() {
    if (this.state.failed) {
      return <p role="alert">{this.props.name} is temporarily unavailable. Please try again later.</p>;
    }
    return this.props.children;
  }
}

