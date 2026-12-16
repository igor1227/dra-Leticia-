import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { EXPERT_INFO } from '../data/expertData';

const MENU_ITEMS = [
  { label: 'Quem sou eu', href: '#quem-sou-eu', external: false },
  { label: 'Resultados', href: '#resultados', external: false },
  { label: 'Como funciona', href: '#como-funciona', external: false },
  { label: 'WhatsApp', href: EXPERT_INFO.whatsappUrl, external: true },
];

export function MinimalHamburgerMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
    };
  }, [isOpen]);

  return (
    <div ref={containerRef} className="fixed top-4 right-4 z-50">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="quick-section-menu"
        aria-label={isOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
        className="flex items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] rounded-xl bg-white/95 backdrop-blur-md border border-[#EAE4DA] text-[#2B251F] shadow-sm transition-colors duration-200 hover:bg-[#FAF7F2] cursor-pointer"
      >
        {isOpen ? (
          <X className="w-5 h-5" strokeWidth={1.8} />
        ) : (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            strokeLinecap="round"
            aria-hidden="true"
            className="w-5 h-5"
          >
            <line x1="4" y1="7" x2="20" y2="7" />
            <line x1="4" y1="12" x2="20" y2="12" />
            <line x1="4" y1="17" x2="20" y2="17" />
          </svg>
        )}
      </button>

      {isOpen && (
        <nav
          id="quick-section-menu"
          aria-label="Navegação rápida"
          className="absolute right-0 mt-2 w-52 rounded-2xl bg-white/98 backdrop-blur-md border border-[#EAE4DA] shadow-[0_14px_34px_rgba(43,37,31,0.1)] py-2"
        >
          <ul className="flex flex-col">
            {MENU_ITEMS.map((item) => (
              <li key={item.label}>
                {item.external ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-between px-4 min-h-[44px] text-[15px] font-medium text-[#187E42] hover:bg-[#FAF7F2] transition-colors"
                  >
                    <span>{item.label}</span>
                    <span aria-hidden="true" className="text-xs">
                      →
                    </span>
                  </a>
                ) : (
                  <a
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center px-4 min-h-[44px] text-[15px] font-medium text-[#2B251F] hover:bg-[#FAF7F2] hover:text-[#9A7452] transition-colors"
                  >
                    {item.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
