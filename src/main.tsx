import React, { Suspense, lazy } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import { NavigationProvider } from './context/NavigationContext';
import { BagProvider } from './context/BagContext';
import { BrandLogo } from './components/04-content/BrandLogo';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Failed to find root element in DOM');
}

// The cinematic experience is the default entry; the original application remains available explicitly.
const searchParams = new URLSearchParams(window.location.search);
const isProductionExperience = searchParams.get('experience') === 'production';
const isCinematicPreview = !isProductionExperience;

// Dynamically import CinematicPrototype only when cinematic route is requested
const CinematicPrototype = lazy(() =>
  import('./views/cinematic/CinematicPrototype').then((module) => ({
    default: module.CinematicPrototype,
  }))
);

// Loading fallback matching Mittika cinematic aesthetic
const CinematicLoadingFallback: React.FC = () => (
  <div
    role="status"
    aria-live="polite"
    className="min-h-[100dvh] w-full bg-[#CAB29A] text-[#2C241E] flex flex-col items-center justify-center font-sans p-6"
  >
    <div className="flex flex-col items-center space-y-4 max-w-sm text-center">
      <BrandLogo variant="original" className="h-8 w-auto" />
      <div className="w-8 h-0.5 bg-[#993333]/30 overflow-hidden relative">
        <div className="absolute inset-0 bg-[#E8A365] animate-pulse" />
      </div>
      <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#2C241E]/80">
        Loading Cinematic Experience...
      </p>
    </div>
  </div>
);

// Resilient Error Boundary for dynamic chunk loading failures
interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

class CinematicErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Failed to load cinematic prototype chunk:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="min-h-[100dvh] w-full bg-[#CAB29A] text-[#2C241E] flex flex-col items-center justify-center font-sans p-6 text-center"
        >
          <div className="max-w-md space-y-4 border border-[#E3DDD5] border-t-2 border-t-[#993333] bg-[#FAFAFA] text-[#2C241E] p-6 sm:p-8">
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#993333] font-bold">
              ● Experience Load Interrupted
            </span>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#2C241E]">
              Unable to load cinematic experience
            </h2>
            <p className="text-xs sm:text-sm text-[#2C241E]/85 leading-relaxed font-sans">
              A network disruption prevented loading the spatial narrative components.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-3 font-mono text-[10px] uppercase tracking-wider">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="px-3 py-1.5 bg-[#1C2A39] text-[#FAFAFA] font-bold hover:bg-[#993333] transition-colors"
              >
                ↻ Retry
              </button>
              <button
                type="button"
                onClick={() => {
                  window.location.href = `${window.location.pathname}?experience=production`;
                }}
                className="px-3 py-1.5 border border-[#E3DDD5] text-[#FAFAFA] hover:bg-[#2C241E] transition-colors"
              >
                ← Return to Production
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    {isCinematicPreview ? (
      <CinematicErrorBoundary>
        <Suspense fallback={<CinematicLoadingFallback />}>
          <NavigationProvider>
            <BagProvider>
              <CinematicPrototype />
            </BagProvider>
          </NavigationProvider>
        </Suspense>
      </CinematicErrorBoundary>
    ) : (
      <App />
    )}
  </React.StrictMode>
);
