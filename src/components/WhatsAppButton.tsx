import { EXPERT_INFO } from '../data/expertData';

export function WhatsAppSvg({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.34.14 11.91c0 2.1.55 4.15 1.59 5.95L0 24l6.33-1.66a11.87 11.87 0 0 0 5.72 1.46h.01c6.57 0 11.92-5.34 11.92-11.91a11.84 11.84 0 0 0-3.46-8.41ZM12.06 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.76.98 1-3.66-.24-.37a9.86 9.86 0 0 1-1.52-5.24c0-5.45 4.44-9.89 9.91-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.87-9.89 9.87Zm5.43-7.4c-.3-.15-1.76-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

interface WhatsAppCtaButtonProps {
  label?: string;
  variant?: 'primary' | 'onDark';
  fullWidthOnMobile?: boolean;
}

export function WhatsAppCtaButton({
  label = 'Agendar primeira consulta gratuita',
  variant = 'primary',
  fullWidthOnMobile = true,
}: WhatsAppCtaButtonProps) {
  const baseClasses =
    'inline-flex items-center justify-center gap-3 min-h-[52px] px-7 py-3.5 rounded-xl font-medium text-[15px] sm:text-base tracking-[-0.01em] transition-all duration-200 active:scale-[0.98] shadow-sm cursor-pointer';
  const widthClasses = fullWidthOnMobile ? 'w-full sm:w-auto' : 'w-auto';
  const variantClasses =
    variant === 'onDark'
      ? 'bg-[#25D366] text-[#112417] font-semibold hover:bg-[#2be06e] shadow-[0_10px_28px_rgba(0,0,0,0.22)]'
      : 'bg-[#187E42] text-white hover:bg-[#136735] shadow-[0_8px_22px_rgba(24,126,66,0.22)]';

  return (
    <a
      href={EXPERT_INFO.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`${baseClasses} ${widthClasses} ${variantClasses}`}
    >
      <WhatsAppSvg className="w-5 h-5 shrink-0" />
      <span>{label}</span>
    </a>
  );
}

export function FloatingWhatsAppButton() {
  return (
    <a
      href={EXPERT_INFO.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Agendar primeira consulta gratuita pelo WhatsApp"
      title="Falar com Dra. Leticia Silva no WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex items-center justify-center w-14 h-14 min-w-[56px] min-h-[56px] rounded-full bg-[#25D366] text-white hover:bg-[#20bd5b] transition-transform duration-200 hover:scale-105 active:scale-95 whatsapp-float-pulse"
    >
      <WhatsAppSvg className="w-7 h-7" />
    </a>
  );
}
