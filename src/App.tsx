import { useState } from 'react';
import {
  Check,
  Clock,
  Compass,
  Expand,
  Instagram,
  MapPin,
  ShieldCheck,
  Smile,
  UserCheck,
} from 'lucide-react';
import {
  ABOUT_BULLETS,
  BEHIND_THE_SCENES,
  CONSULTATION_STEPS,
  EXPERT_INFO,
  GalleryPhoto,
  RESULTS_GALLERY,
  TRUST_PILLARS,
  TrustPillar,
} from './data/expertData';
import { MinimalHamburgerMenu } from './components/MinimalHamburgerMenu';
import { ResilientImage } from './components/ResilientImage';
import { ResultsLightbox } from './components/ResultsLightbox';
import {
  FloatingWhatsAppButton,
  WhatsAppCtaButton,
  WhatsAppSvg,
} from './components/WhatsAppButton';

function TrustIcon({ name }: { name: TrustPillar['iconName'] }) {
  const props = { className: 'w-5 h-5 text-[#9A7452]', strokeWidth: 1.75 };
  switch (name) {
    case 'user-check':
      return <UserCheck {...props} />;
    case 'shield-check':
      return <ShieldCheck {...props} />;
    case 'compass':
      return <Compass {...props} />;
    case 'smile':
      return <Smile {...props} />;
    case 'clock':
      return <Clock {...props} />;
  }
}

export default function App() {
  const [lightboxState, setLightboxState] = useState<{
    photos: GalleryPhoto[];
    index: number;
    showCaption: boolean;
  } | null>(null);

  const openLightbox = (
    photos: GalleryPhoto[],
    index: number,
    showCaption = true,
  ) => {
    setLightboxState({ photos, index, showCaption });
  };

  const behindPhoto = BEHIND_THE_SCENES[0];

  return (
    <div className="min-h-screen bg-white text-[#2B251F]">
      {/* Discreet fixed top-right 3-line menu trigger only */}
      <MinimalHamburgerMenu />

      <main>
        {/* 1. HERO (Branco puro) — Nome e foto em destaque logo no topo */}
        <section className="pt-6 pb-14 sm:pt-10 sm:pb-20 lg:pt-14 lg:pb-24 px-5 sm:px-8 bg-white border-b border-[#EFEAE2]">
          <div className="max-w-6xl mx-auto">
            {/* Nome em destaque no topo, sem truncar e sem barra de menu */}
            <header className="pr-14 sm:pr-0 pb-6 mb-6 lg:mb-10 border-b border-[#EFEAE2]">
              <p className="font-serif text-[26px] sm:text-[32px] font-semibold tracking-[-0.015em] text-[#2B251F] leading-tight">
                Dra. {EXPERT_INFO.name}
              </p>
              <p className="mt-1 text-sm sm:text-[15px] font-medium text-[#665B50]">
                <span>{EXPERT_INFO.role}</span>
                <span aria-hidden="true" className="mx-2 text-[#9A7452]">
                  ·
                </span>
                <span className="tabular-nums">{EXPERT_INFO.cro}</span>
                <span aria-hidden="true" className="mx-2 text-[#9A7452]">
                  ·
                </span>
                <span>{EXPERT_INFO.city}</span>
              </p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              {/* Foto grande no topo (mobile: aparece antes do texto; desktop: coluna direita em destaque) */}
              <div className="lg:col-span-5 lg:order-2">
                <div className="h-full overflow-hidden rounded-2xl bg-[#FAF7F2] border border-[#EAE4DA] aspect-[4/4.5] sm:aspect-[4/4] lg:aspect-auto lg:min-h-[500px] max-w-md lg:max-w-none">
                  <ResilientImage
                    src={EXPERT_INFO.heroPhoto.src}
                    alt={EXPERT_INFO.heroPhoto.alt}
                    loading="eager"
                    fetchPriority="high"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 lg:order-1 flex flex-col justify-center">
                <h1 className="font-serif text-[clamp(1.95rem,4.4vw,3.25rem)] font-semibold leading-[1.14] tracking-[-0.02em] text-[#2B251F]">
                  Eu ajudo você a voltar a sorrir e comer com segurança com
                  implantes dentários.
                </h1>

                <p className="mt-5 sm:mt-6 text-base sm:text-lg leading-relaxed text-[#665B50] max-w-xl">
                  Atendimento direto comigo em{' '}
                  <strong className="font-semibold text-[#2B251F]">
                    {EXPERT_INFO.city}
                  </strong>
                  , com planejamento cuidadoso, conforto e tranquilidade para
                  você recuperar a firmeza ao mastigar e a naturalidade do seu
                  sorriso.
                </p>

                <div className="mt-7 sm:mt-8 flex flex-col items-start">
                  <WhatsAppCtaButton label="Agendar primeira consulta gratuita" />
                  <p className="mt-3 text-[13px] font-medium text-[#665B50] tracking-[0.01em]">
                    Resposta rápida · Sem compromisso
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. BLOCO “QUEM SOU EU” (Bege bem claro) */}
        <section
          id="quem-sou-eu"
          className="py-16 sm:py-20 lg:py-24 px-5 sm:px-8 bg-[#FAF7F2] border-b border-[#EFEAE2]"
        >
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="h-full min-h-[360px] lg:min-h-[460px] overflow-hidden rounded-2xl bg-white border border-[#EAE4DA]">
                <ResilientImage
                  src={EXPERT_INFO.aboutPhoto.src}
                  alt={EXPERT_INFO.aboutPhoto.alt}
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col justify-center">
              <p className="text-sm font-semibold text-[#9A7452] tracking-[0.02em] mb-2">
                Quem sou eu
              </p>
              <h2 className="font-serif text-[clamp(1.65rem,3.2vw,2.5rem)] font-semibold leading-[1.2] text-[#2B251F]">
                Prazer, eu sou a Leticia Silva — e cuido do seu sorriso
                pessoalmente.
              </h2>

              <p className="mt-5 text-base sm:text-[17px] leading-[1.68] text-[#2B251F]/85 max-w-2xl">
                Sei que decidir fazer um implante dentário costuma vir junto com
                dúvidas e até insegurança. Por isso, o meu trabalho não começa na
                cadeira do consultório, e sim em uma conversa franca para ouvir o
                que incomoda você e o que você espera voltar a viver sem medo de
                sorrir ou mastigar.
              </p>

              <ul className="mt-7 space-y-4">
                {ABOUT_BULLETS.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3.5">
                    <span
                      aria-hidden="true"
                      className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white border border-[#EAE4DA] text-[#2B251F]"
                    >
                      <Check className="w-3.5 h-3.5" strokeWidth={2.3} />
                    </span>
                    <span className="text-[15px] sm:text-base leading-relaxed text-[#2B251F]/90">
                      {bullet}
                    </span>
                  </li>
                ))}
              </ul>

              <p className="mt-7 text-sm font-medium text-[#665B50]">
                {EXPERT_INFO.name} · {EXPERT_INFO.role} · {EXPERT_INFO.cro}
              </p>
            </div>
          </div>
        </section>

        {/* 3. BLOCO “RESULTADOS REAIS” (Branco puro, sem textos abaixo das fotos) */}
        <section
          id="resultados"
          className="py-16 sm:py-20 lg:py-24 px-5 sm:px-8 bg-white border-b border-[#EFEAE2]"
        >
          <div className="max-w-6xl mx-auto">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#9A7452] tracking-[0.02em] mb-2">
                Resultados reais
              </p>
              <h2 className="font-serif text-[clamp(1.65rem,3.2vw,2.5rem)] font-semibold leading-[1.2] text-[#2B251F]">
                Sorrisos planejados para devolver função e naturalidade
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#665B50]">
                Toque em qualquer imagem abaixo para ampliar.
              </p>
            </div>

            <div className="mt-9 grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
              {RESULTS_GALLERY.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => openLightbox(RESULTS_GALLERY, index, false)}
                  aria-label={`Ampliar resultado ${index + 1}`}
                  className="group relative overflow-hidden rounded-2xl bg-[#FAF7F2] border border-[#EAE4DA] aspect-square w-full transition-transform duration-200 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[#9A7452] cursor-pointer"
                >
                  <ResilientImage
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-3 right-3 flex items-center justify-center w-9 h-9 rounded-lg bg-white/95 text-[#2B251F] border border-[#EAE4DA] shadow-sm opacity-90 group-hover:bg-[#2B251F] group-hover:text-white transition-colors"
                  >
                    <Expand className="w-4 h-4" />
                  </span>
                </button>
              ))}
            </div>

            <p className="mt-6 text-xs sm:text-[13px] text-[#665B50]">
              Resultados podem variar de pessoa para pessoa.
            </p>
          </div>
        </section>

        {/* 4. BLOCO “POR QUE CONFIAR EM MIM?” (Branco puro com cards suaves) */}
        <section
          id="diferenciais"
          className="py-16 sm:py-20 lg:py-24 px-5 sm:px-8 bg-white border-b border-[#EFEAE2]"
        >
          <div className="max-w-6xl mx-auto">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#9A7452] tracking-[0.02em] mb-2">
                Por que confiar em mim?
              </p>
              <h2 className="font-serif text-[clamp(1.65rem,3.2vw,2.5rem)] font-semibold leading-[1.2] text-[#2B251F]">
                Segurança em cada decisão, do primeiro contato ao seu novo sorriso
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5 sm:gap-6">
              {TRUST_PILLARS.map((pillar, index) => {
                const spanClasses =
                  index < 2 ? 'lg:col-span-3' : 'lg:col-span-2';
                return (
                  <article
                    key={pillar.id}
                    className={`${spanClasses} rounded-2xl bg-[#FAF7F2] border border-[#EAE4DA] p-6 sm:p-7 flex flex-col justify-between`}
                  >
                    <div>
                      <div className="w-10 h-10 rounded-xl bg-white border border-[#EAE4DA] flex items-center justify-center mb-5">
                        <TrustIcon name={pillar.iconName} />
                      </div>
                      <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#2B251F] leading-snug">
                        {pillar.title}
                      </h3>
                      <p className="mt-2.5 text-[15px] leading-relaxed text-[#665B50]">
                        {pillar.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. CTA INTERMEDIÁRIO (Bege bem claro) */}
        <section className="py-14 sm:py-18 px-5 sm:px-8 bg-[#F7F3EC] border-b border-[#EFEAE2]">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <h2 className="font-serif text-[clamp(1.5rem,3vw,2.2rem)] font-semibold leading-[1.22] text-[#2B251F]">
                Está em dúvida se o implante é a melhor opção para o seu caso?
              </h2>
              <p className="mt-3 text-base sm:text-[17px] leading-relaxed text-[#665B50] max-w-xl">
                Você não precisa decidir nada no escuro. Na sua primeira
                consulta gratuita, eu avalio a sua necessidade com calma e
                respondo todas as suas perguntas antes de qualquer procedimento.
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-col lg:items-end">
              <WhatsAppCtaButton label="Agendar primeira consulta gratuita" />
              <p className="mt-3 text-[13px] font-medium text-[#665B50]">
                Atendimento direto comigo pelo WhatsApp
              </p>
            </div>
          </div>
        </section>

        {/* 6. BLOCO “COMO FUNCIONA A PRIMEIRA CONSULTA” (Branco puro) */}
        <section
          id="como-funciona"
          className="py-16 sm:py-20 lg:py-24 px-5 sm:px-8 bg-white border-b border-[#EFEAE2]"
        >
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-7">
                <p className="text-sm font-semibold text-[#9A7452] tracking-[0.02em] mb-2">
                  Como funciona a primeira consulta
                </p>
                <h2 className="font-serif text-[clamp(1.65rem,3.2vw,2.5rem)] font-semibold leading-[1.2] text-[#2B251F]">
                  Três passos simples para começar com tranquilidade
                </h2>
              </div>
              <div className="lg:col-span-5 lg:text-right">
                <p className="text-sm sm:text-[15px] font-medium text-[#665B50]">
                  Primeira consulta gratuita e sem compromisso
                </p>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              {CONSULTATION_STEPS.map((step) => (
                <div
                  key={step.stepNumber}
                  className="rounded-2xl bg-[#FAF7F2] border border-[#EAE4DA] p-6 sm:p-7"
                >
                  <span className="font-serif text-2xl font-semibold tabular-nums text-[#9A7452]">
                    {step.stepNumber}.
                  </span>
                  <h3 className="mt-3 font-serif text-xl font-semibold text-[#2B251F]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#665B50]">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-[#FAF7F2] border border-[#EAE4DA] px-6 py-5">
              <div className="flex items-start sm:items-center gap-3">
                <MapPin className="w-5 h-5 text-[#9A7452] shrink-0 mt-0.5 sm:mt-0" />
                <p className="text-[15px] sm:text-base text-[#2B251F]">
                  <strong className="font-semibold">Onde atendo:</strong>{' '}
                  {EXPERT_INFO.address}
                </p>
              </div>
              <span className="text-sm font-medium text-[#665B50]">
                Avaliação presencial gratuita e sem compromisso
              </span>
            </div>
          </div>
        </section>

        {/* 7. BLOCO “MAIS PROVAS” (Branco puro — formato vertical equilibrado na última foto) */}
        <section
          id="bastidores"
          className="py-16 sm:py-20 lg:py-24 px-5 sm:px-8 bg-white border-b border-[#EFEAE2]"
        >
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold text-[#9A7452] tracking-[0.02em] mb-2">
                Bastidores e atendimento
              </p>
              <h2 className="font-serif text-[clamp(1.65rem,3.2vw,2.5rem)] font-semibold leading-[1.2] text-[#2B251F]">
                Quem cuida do seu sorriso no dia a dia
              </h2>
              <p className="mt-4 text-base sm:text-[17px] leading-[1.68] text-[#665B50] max-w-xl">
                {behindPhoto.caption}
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-[#665B50] max-w-xl">
                Cada etapa é acompanhada de perto para que você saiba
                exatamente o que está acontecendo e se sinta acolhido(a) do
                início ao fim.
              </p>
            </div>

            <div className="lg:col-span-5">
              <button
                type="button"
                onClick={() => openLightbox(BEHIND_THE_SCENES, 0, true)}
                aria-label="Ampliar foto de bastidores da Dra. Leticia Silva"
                className="group relative block w-full max-w-sm mx-auto lg:mr-0 lg:ml-auto overflow-hidden rounded-2xl bg-[#FAF7F2] border border-[#EAE4DA] text-left cursor-pointer"
              >
                <div className="aspect-[3/4] w-full overflow-hidden">
                  <ResilientImage
                    src={behindPhoto.src}
                    alt={behindPhoto.alt}
                    loading="lazy"
                    className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <span
                  aria-hidden="true"
                  className="absolute bottom-3.5 right-3.5 flex items-center justify-center w-9 h-9 rounded-lg bg-white/95 text-[#2B251F] border border-[#EAE4DA] shadow-sm group-hover:bg-[#2B251F] group-hover:text-white transition-colors"
                >
                  <Expand className="w-4 h-4" />
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* 8. CTA FINAL (Bege bem claro) */}
        <section className="py-16 sm:py-20 lg:py-24 px-5 sm:px-8 bg-[#F7F3EC] border-b border-[#EFEAE2]">
          <div className="max-w-6xl mx-auto">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold text-[#9A7452] tracking-[0.02em] mb-3">
                Primeira consulta gratuita · {EXPERT_INFO.city}
              </p>
              <h2 className="font-serif text-[clamp(1.85rem,3.8vw,2.9rem)] font-semibold leading-[1.16] text-[#2B251F]">
                Dê o primeiro passo hoje para voltar a sorrir e comer sem
                receio.
              </h2>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#665B50] max-w-2xl">
                Me mande uma mensagem no WhatsApp e agende sua primeira consulta
                gratuita na Rua Ana Carneiro, 192, em Uberlândia/MG.
              </p>

              <div className="mt-8 flex flex-col items-start">
                <WhatsAppCtaButton label="Agendar primeira consulta gratuita" />
                <p className="mt-3 text-[13px] font-medium text-[#665B50]">
                  Resposta rápida · Primeira consulta gratuita e sem compromisso
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 9. RODAPÉ SIMPLES (Branco puro) */}
      <footer className="bg-white text-[#2B251F] py-10 sm:py-12 px-5 sm:px-8 pb-24 sm:pb-12">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-[#EFEAE2] pb-8">
          <div>
            <p className="font-serif text-lg font-semibold text-[#2B251F]">
              Dra. {EXPERT_INFO.name}
            </p>
            <p className="mt-1 text-sm text-[#665B50]">
              {EXPERT_INFO.role} · {EXPERT_INFO.cro}
            </p>
            <p className="mt-1 text-sm text-[#665B50]">
              {EXPERT_INFO.address}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={EXPERT_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE4DA] text-sm font-medium text-[#2B251F] hover:bg-[#F7F3EC] transition-colors"
            >
              <Instagram className="w-4 h-4 text-[#9A7452]" />
              <span>{EXPERT_INFO.instagramHandle}</span>
            </a>
            <a
              href={EXPERT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-[#FAF7F2] border border-[#EAE4DA] text-sm font-medium text-[#2B251F] hover:bg-[#F7F3EC] transition-colors"
            >
              <WhatsAppSvg className="w-4 h-4 text-[#187E42]" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="max-w-6xl mx-auto pt-6 text-xs sm:text-sm text-[#665B50]">
          © {EXPERT_INFO.name}
        </div>
      </footer>

      {/* Botão flutuante do WhatsApp (canto inferior direito, >= 56px, #25D366) */}
      <FloatingWhatsAppButton />

      {/* Lightbox para galeria de resultados e bastidores */}
      <ResultsLightbox
        photos={lightboxState?.photos ?? []}
        activeIndex={lightboxState?.index ?? null}
        showCaption={lightboxState?.showCaption ?? true}
        onClose={() => setLightboxState(null)}
        onSelectIndex={(index) =>
          setLightboxState((prev) => (prev ? { ...prev, index } : null))
        }
      />
    </div>
  );
}
