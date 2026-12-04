import { useEffect, useId, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import Button from "./Button";

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
};

export function Modal({ isOpen, onClose, title, children }: ModalProps) {
  const titleId = useId();

  useEffect(() => {
    if (!isOpen) return;

    // 1) Esc bosilsa yopish
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKeyDown);

    // 2) Orqadagi sahifa scroll bo'lmasin
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // 3) Cleanup: modal yopilganda hammasini qaytarish
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // createPortal: modal DOM'da <body> ichiga chiziladi,
  // shuning uchun ota elementning overflow/z-index'i unga ta'sir qilmaydi
  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay: alohida element, bosilsa yopiladi */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Content: overlay'ning ichida emas, yonida. Shuning uchun content bosilsa yopilmaydi */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-xl bg-white p-6 shadow-xl"
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <h2 id={titleId} className="text-lg font-semibold">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Yopish"
            className="rounded p-1 text-gray-500 hover:bg-gray-100"
          >
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>,
    document.body,
  );
}

// Ishlatish:
export function ModalDemo() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>Modalni ochish</Button>
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Salom">
        <p>Bu modal ichidagi matn.</p>
      </Modal>
    </>
  );
}
