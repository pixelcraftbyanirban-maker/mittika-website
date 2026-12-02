import React, { Suspense, lazy } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import { ExperienceSelectionScreen } from './ExperienceSelectionScreen';
import { NavigationProvider } from './context/NavigationContext';
import { BagProvider } from './context/BagContext';
import { BrandLogo } from './components/04-content/BrandLogo';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Failed to find root element in DOM');
}

const CinematicExperience = lazy(() =>
  import('./views/cinematic/CinematicPrototype').then((module) => ({
    default: module.CinematicPrototype,
  }))
);

const ClassicExperience = lazy(() =>
  import('./classic/ClassicExperience').then((module) => ({
    default: module.ClassicExperience,
  }))
);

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

const ClassicLoadingFallback: React.FC = () => (
  <div
    role="status"
    aria-live="polite"
    className="min-h-[100dvh] w-full bg-[#E3DDD5] text-[#2C241E] flex flex-col items-center justify-center font-sans p-6"
  >
    <BrandLogo className="h-8 w-auto" />
    <p className="mt-5 font-mono text-[10px] tracking-[0.2em] uppercase text-[#2C241E]/80">
      Loading Classic Website...
    </p>
  </div>
);

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class CinematicErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Failed to load cinematic experience:', error, errorInfo);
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
            <h1 className="font-serif text-xl sm:text-2xl font-bold text-[#2C241E]">
              Unable to load cinematic experience
            </h1>
            <p className="text-xs sm:text-sm text-[#2C241E]/85 leading-relaxed font-sans">
              Please try again, or continue to the classic MITTIKĀ website.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-3 font-mono text-[10px] uppercase tracking-wider">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="px-3 py-2 min-h-11 bg-[#1C2A39] text-[#FAFAFA] font-bold hover:bg-[#993333] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#993333]"
              >
                ↻ Retry
              </button>
              <a
                href="/classic"
                className="px-3 py-2 min-h-11 inline-flex items-center border border-[#2C241E]/30 text-[#2C241E] hover:bg-[#E3DDD5] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#993333]"
              >
                ← Open Classic
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

const pathname = window.location.pathname.replace(/\/+$/, '') || '/';

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    {pathname === '/cinematic' ? (
      <CinematicErrorBoundary>
        <Suspense fallback={<CinematicLoadingFallback />}>
          <NavigationProvider>
            <BagProvider>
              <CinematicExperience />
            </BagProvider>
          </NavigationProvider>
        </Suspense>
      </CinematicErrorBoundary>
    ) : pathname === '/classic' ? (
      <Suspense fallback={<ClassicLoadingFallback />}>
        <ClassicExperience />
      </Suspense>
    ) : (
      <ExperienceSelectionScreen />
    )}
  </React.StrictMode>
);
