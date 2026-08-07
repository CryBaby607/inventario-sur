import React, { ReactNode, useEffect, createContext, use } from "react";
import { X } from "lucide-react";

interface ModalContextValue {
  onClose: () => void;
}
const ModalContext = createContext<ModalContextValue | null>(null);

interface ModalRootProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
}

function ModalRoot({ isOpen, onClose, children }: ModalRootProps) {
  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  // Lock scroll
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <ModalContext value={{ onClose }}>
      <div
        className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <div
          className="w-full max-w-[480px] max-h-[90vh] bg-surface-deepest/90 backdrop-blur-2xl border border-border-default rounded-xl shadow-[0_16px_64px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.06)] flex flex-col overflow-hidden animate-scale-in"
        >
          {children}
        </div>
      </div>
    </ModalContext>
  );
}

function ModalHeader({ children }: { children: ReactNode }) {
  const context = use(ModalContext);
  if (!context) throw new Error("ModalHeader must be used within ModalRoot");
  
  return (
    <div className="flex justify-between items-center px-6 py-5 border-b border-border-subtle bg-white/[0.02]">
      <h2 className="font-serif text-[1.1rem] text-text-primary m-0">
        {children}
      </h2>
      <button
        onClick={context.onClose}
        aria-label="Cerrar"
        className="w-8 h-8 rounded-full bg-transparent border border-transparent text-text-secondary flex items-center justify-center cursor-pointer transition-all duration-150 ease-[var(--ease-snappy)] hover:bg-white/5 hover:border-white/10 hover:text-text-primary"
      >
        <X size={16} strokeWidth={2} />
      </button>
    </div>
  );
}

function ModalBody({ children }: { children: ReactNode }) {
  return (
    <div className="p-6 overflow-y-auto">
      {children}
    </div>
  );
}

export const Modal = {
  Root: ModalRoot,
  Header: ModalHeader,
  Body: ModalBody,
};
