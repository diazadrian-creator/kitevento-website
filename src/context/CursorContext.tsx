import { createContext, useContext, useMemo, useRef, useState, type ReactNode } from "react";

export type CursorVariant = "view" | "drag" | "shop" | "whatsapp";

interface CursorState {
  label: string | null;
  variant: CursorVariant | null;
}

interface CursorContextValue {
  state: CursorState;
  show: (label: string, variant?: CursorVariant) => void;
  hide: () => void;
}

const CursorContext = createContext<CursorContextValue | null>(null);

export function CursorProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<CursorState>({ label: null, variant: null });
  const requestId = useRef(0);

  const value = useMemo<CursorContextValue>(
    () => ({
      state,
      show: (label, variant) => {
        requestId.current += 1;
        setState({ label, variant: variant ?? null });
      },
      hide: () => {
        requestId.current += 1;
        setState({ label: null, variant: null });
      },
    }),
    [state]
  );

  return <CursorContext.Provider value={value}>{children}</CursorContext.Provider>;
}

/** Attach to any hoverable element: spread the returned props onto it. */
export function useCursorHover(label: string, variant?: CursorVariant) {
  const ctx = useContext(CursorContext);
  if (!ctx) return {};

  return {
    onMouseEnter: () => ctx.show(label, variant),
    onMouseLeave: () => ctx.hide(),
  };
}

export function useCursorState() {
  const ctx = useContext(CursorContext);
  return ctx?.state ?? { label: null, variant: null };
}
