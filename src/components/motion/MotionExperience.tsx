"use client";

import { Component, lazy, Suspense, useEffect, useRef, useState } from "react";
import type { ErrorInfo, ReactNode } from "react";

// The page is complete without motion, so the animation library loads last.
const MotionScenes = lazy(() => import("@/components/motion/MotionScenes"));

interface MotionErrorBoundaryProps {
  readonly children: ReactNode;
}

interface MotionErrorBoundaryState {
  readonly error: Error | null;
}

class MotionErrorBoundary extends Component<MotionErrorBoundaryProps, MotionErrorBoundaryState> {
  public state: MotionErrorBoundaryState = { error: null };

  public static getDerivedStateFromError(error: Error): MotionErrorBoundaryState {
    return { error };
  }

  public componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error("Portfolio motion initialization failed", {
      error,
      componentStack: info.componentStack,
    });
  }

  public render(): ReactNode {
    return this.state.error === null ? this.props.children : null;
  }
}

interface PortfolioExperienceRootProps {
  readonly children: ReactNode;
}

export function PortfolioExperienceRoot({ children }: PortfolioExperienceRootProps): React.JSX.Element {
  const root = useRef<HTMLDivElement>(null);
  const [pageLoaded, setPageLoaded] = useState<boolean>(false);

  useEffect((): (() => void) | undefined => {
    const start = (): void => setPageLoaded(true);
    if (document.readyState === "complete") {
      const frame = requestAnimationFrame(start);
      return (): void => cancelAnimationFrame(frame);
    }
    window.addEventListener("load", start, { once: true });
    return (): void => window.removeEventListener("load", start);
  }, []);

  return (
    <div ref={root} className="portfolio-shell" data-motion-root data-motion-state="static">
      {children}
      {pageLoaded ? (
        <MotionErrorBoundary>
          <Suspense fallback={null}>
            <MotionScenes root={root} />
          </Suspense>
        </MotionErrorBoundary>
      ) : null}
    </div>
  );
}
