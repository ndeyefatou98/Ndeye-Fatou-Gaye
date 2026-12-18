import { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class FirestoreErrorBoundary extends Component<Props, State> {
  state: State = {
    hasError: false,
    errorMessage: '',
  };

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      errorMessage: error.message || 'Une erreur inattendue est survenue.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('SANDIKA ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#FCFBF8] px-6 py-12 text-[#1C1917]">
          <div className="w-full max-w-md rounded-2xl border border-[#E7E2D8] bg-white p-8 text-center shadow-lg">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E64815]">
              SANDIKA délices · Marché Sandika
            </p>
            <h1 className="mt-2 font-serif text-2xl font-semibold text-[#1C1917]">
              Une erreur temporaire est survenue
            </h1>
            <p className="mt-2 text-sm text-[#57524C]">
              Impossible d’afficher cette section pour le moment. Vous pouvez
              actualiser ou réessayer.
            </p>
            <button
              type="button"
              onClick={() => this.setState({ hasError: false, errorMessage: '' })}
              className="mt-6 inline-flex min-h-[42px] cursor-pointer items-center justify-center rounded-lg bg-[#193B17] px-6 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#258038]"
            >
              Réessayer
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
