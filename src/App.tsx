import React, { Suspense, lazy, useMemo, useState } from 'react';
import {
  Check,
  Columns2,
  BookOpen,
  Target,
  Layers,
  Smartphone,
  ClipboardCheck,
  ChevronDown,
  Star,
  ShieldCheck,
  Mail,
  Users,
  ZoomIn,
  ArrowDown,
} from 'lucide-react';
import {
  ACCESS_STEPS,
  BONUS_ITEMS,
  CARROSSEL_FICHAS,
  CHECKOUT_URLS,
  DEPOIMENTOS,
  FAQ_ITEMS,
  HERO_CHECKS,
  IMAGES,
  MATERIAL_CARDS,
  PARA_QUEM_CARDS,
  PLANO_BASICO_ITEMS,
  PLANO_COMPLETO_ITEMS,
  RECEBER_CHECKS,
  TRANSFORMACAO_CHECKS,
  type AccessStep,
  type LegalDocType,
  type MaterialCardItem,
} from './data/content';
import { CtaButton } from './components/CtaButton';
import { ResilientImage } from './components/ResilientImage';
import { CountdownTimer } from './components/CountdownTimer';
import { GuaranteeSeal } from './components/GuaranteeSeal';
import { UpgradeModal } from './components/UpgradeModal';
import { PaymentTrustRow } from './components/PaymentTrustRow';

const FichaLightbox = lazy(() =>
  import('./components/FichaLightbox').then((m) => ({ default: m.FichaLightbox }))
);
const LegalModal = lazy(() =>
  import('./components/LegalModal').then((m) => ({ default: m.LegalModal }))
);

function renderMaterialIcon(icon: MaterialCardItem['icon']) {
  const cls = 'w-6 h-6 text-[#14555A]';
  switch (icon) {
    case 'columns':
      return <Columns2 className={cls} aria-hidden="true" />;
    case 'book':
      return <BookOpen className={cls} aria-hidden="true" />;
    case 'target':
      return <Target className={cls} aria-hidden="true" />;
    case 'layers':
      return <Layers className={cls} aria-hidden="true" />;
    case 'smartphone':
      return <Smartphone className={cls} aria-hidden="true" />;
    case 'clipboard':
      return <ClipboardCheck className={cls} aria-hidden="true" />;
  }
}

function renderAccessIcon(icon: AccessStep['icon']) {
  const cls = 'w-6 h-6 text-[#F7F2E7]';
  switch (icon) {
    case 'shield':
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case 'mail':
      return <Mail className={cls} aria-hidden="true" />;
    case 'bookOpen':
      return <BookOpen className={cls} aria-hidden="true" />;
    case 'users':
      return <Users className={cls} aria-hidden="true" />;
  }
}

export default function App() {
  const [upgradeModalOpen, setUpgradeModalOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [openFaqId, setOpenFaqId] = useState<number | null>(1);
  const [legalDoc, setLegalDoc] = useState<LegalDocType | null>(null);

  const todayFormatted = useMemo(() => {
    const now = new Date();
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    return `${day}/${month}`;
  }, []);

  const marqueeFichas = useMemo(
    () => [...CARROSSEL_FICHAS, ...CARROSSEL_FICHAS],
    []
  );

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#F7F2E7] text-[#1C1B1A]">
      {/* 1. Barra superior */}
      <div className="w-full bg-[#B3271E] text-[#F7F2E7] px-4 py-2.5 text-center">
        <p className="text-xs sm:text-sm font-bold tracking-wider uppercase leading-snug tabular-nums">
          ⚡ OFERTA ESPECIAL DISPONÍVEL APENAS HOJE — {todayFormatted}
        </p>
      </div>

      <main>
        {/* 2. Hero (fundo carvão) */}
        <section className="bg-carvao-sumi text-[#F7F2E7] pt-10 pb-14 sm:pt-14 sm:pb-20 px-4 sm:px-6 border-b border-[#C69A3A]/20">
          <div className="max-w-5xl mx-auto">
            <div className="text-center max-w-3xl mx-auto">
              <p className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#C69A3A]">
                Bunkai Visual Goju-Ryu — 120 Aplicações dos 12 Katas
              </p>

              <h1 className="mt-4 font-display font-extrabold text-[38px] sm:text-5xl lg:text-[58px] leading-[1.03] tracking-tight text-[#F7F2E7]">
                <span className="text-[#B3271E]">120 aplicações de bunkai</span>{' '}
                desenhadas dos 12 katas Goju-Ryu
              </h1>

              <p className="mt-3 sm:mt-4 text-lg sm:text-2xl font-medium text-[#F7F2E7]/90">
                uma ficha por movimento, com o atacante na frente
              </p>
            </div>

            {/* Mockup principal */}
            <div className="mt-8 sm:mt-10 max-w-3xl mx-auto">
              <ResilientImage
                src={IMAGES.heroMockup}
                srcSet={IMAGES.heroMockupSrcSet}
                sizes="(max-width: 640px) calc(100vw - 32px), 768px"
                width={640}
                height={640}
                alt="Mockup do material Bunkai Visual Goju-Ryu com fichas e celular"
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                fit="contain"
                wrapperClassName="w-full rounded-2xl bg-[#1C1B1A] aspect-[4/3] sm:aspect-[16/10]"
              />
            </div>

            <div className="mt-8 max-w-2xl mx-auto">
              <p className="text-center text-[15px] sm:text-lg leading-relaxed text-[#F7F2E7]/85">
                Saiba para que serve cada movimento e responda na banca sem
                travar. De um lado o movimento como você faz no kata, do outro o
                mesmo movimento com o atacante na frente. Embaixo, o{' '}
                <strong className="text-[#E0534A] font-semibold">ATAQUE</strong>,
                a sua{' '}
                <strong className="text-[#59B5BC] font-semibold">
                  RESPOSTA
                </strong>{' '}
                e o{' '}
                <strong className="text-[#E5C97B] font-semibold">ERRO</strong>{' '}
                que faz a defesa falhar.
              </p>

              <ul className="mt-7 space-y-3 sm:space-y-3.5 max-w-xl mx-auto">
                {HERO_CHECKS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[15px] sm:text-base text-[#F7F2E7]"
                  >
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-[#1DB954] text-white flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 stroke-[3]" aria-hidden="true" />
                    </span>
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col items-center text-center">
                <CtaButton>ACESSAR AGORA</CtaButton>
                <p className="mt-3 text-xs sm:text-sm text-[#F7F2E7]/75">
                  Você recebe o acesso após a confirmação do pagamento.
                </p>
                <div className="mt-2.5 flex items-center justify-center gap-2 text-xs font-semibold text-[#C69A3A] tracking-wide">
                  <span>Acesso imediato</span>
                  <span aria-hidden="true">·</span>
                  <span>100% digital</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Veja cada movimento (fundo papel) */}
        <section className="bg-papel-grain py-14 sm:py-20 px-4 sm:px-6 border-b border-[#1C1B1A]/10">
          <div className="max-w-5xl mx-auto">
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[44px] leading-[1.08] text-center text-[#1C1B1A] max-w-2xl mx-auto">
              Veja cada movimento do kata com o atacante na frente
            </h2>

            {/* Ficha em destaque */}
            <div className="mt-8 sm:mt-10 max-w-3xl mx-auto">
              <button
                type="button"
                onClick={() => setLightboxIndex(0)}
                className="group relative block w-full rounded-2xl bg-white border border-[#14555A]/25 p-2 sm:p-3 shadow-[0_14px_34px_-14px_rgba(28,27,26,0.22)] hover:border-[#14555A]/55 transition-all cursor-zoom-in focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#14555A]/30"
                aria-label="Ampliar ficha de bunkai em destaque"
              >
                <ResilientImage
                  src={IMAGES.fichaDestaque}
                  srcSet={IMAGES.fichaDestaqueSrcSet}
                  sizes="(max-width: 768px) calc(100vw - 48px), 744px"
                  width={800}
                  height={1131}
                  alt="Ficha em destaque do Bunkai Visual Goju-Ryu mostrando kata e aplicação lado a lado"
                  loading="lazy"
                  decoding="async"
                  fit="contain"
                  wrapperClassName="w-full aspect-[800/1131] rounded-xl bg-white"
                />
                <span className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#14555A]">
                  <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                  Toque para ampliar a ficha
                </span>
              </button>
            </div>

            {/* Carrossel infinito contínuo das 8 fichas reais (não para ao tocar) */}
            <div className="mt-10 sm:mt-12 -mx-4 sm:-mx-6 overflow-hidden select-none pointer-events-none">
              <div className="fichas-marquee-track gap-4 pr-4">
                {marqueeFichas.map((ficha, idx) => (
                  <div
                    key={`${ficha.id}-${idx}`}
                    className="shrink-0 w-[68vw] max-w-[270px] sm:w-[260px] rounded-xl bg-white border border-[#14555A]/20 p-2 shadow-sm"
                    aria-hidden={idx >= CARROSSEL_FICHAS.length}
                  >
                    <ResilientImage
                      src={ficha.src}
                      srcSet={ficha.srcSet}
                      sizes="(max-width: 640px) 68vw, 260px"
                      width={ficha.width}
                      height={ficha.height}
                      alt={ficha.alt}
                      loading="lazy"
                      decoding="async"
                      fit="contain"
                      wrapperClassName="w-full aspect-[360/509] rounded-lg bg-white"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. O que o material possui (fundo papel) */}
        <section className="bg-[#F7F2E7] py-14 sm:py-20 px-4 sm:px-6 border-b border-[#1C1B1A]/10">
          <div className="max-w-5xl mx-auto">
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[42px] leading-[1.08] text-center text-[#1C1B1A] max-w-3xl mx-auto">
              O Bunkai Visual Goju-Ryu — 120 Aplicações dos 12 Katas possui:
            </h2>

            <div className="mt-9 sm:mt-11 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {MATERIAL_CARDS.map((card) => (
                <article
                  key={card.id}
                  className="bg-white rounded-2xl border border-[#14555A]/20 p-6 flex flex-col gap-3 shadow-[0_6px_18px_-12px_rgba(28,27,26,0.2)]"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#14555A]/10 flex items-center justify-center shrink-0">
                    {renderMaterialIcon(card.icon)}
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="font-display font-bold text-2xl leading-tight text-[#1C1B1A]">
                      {card.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] leading-relaxed text-[#6B655C]">
                      {card.description}
                    </p>
                    {card.tag && (
                      <p className="pt-1 text-xs font-bold uppercase tracking-wide text-[#B3271E]">
                        {card.tag}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-9 text-center flex flex-col items-center gap-4">
              <p className="text-base sm:text-lg font-semibold text-[#1C1B1A]">
                Fichas prontas para estudar e levar ao dojo.
              </p>
              <CtaButton>Quero o Bunkai Visual</CtaButton>
            </div>
          </div>
        </section>

        {/* 5. Dor / transformação (fundo papel, card destacado) */}
        <section className="bg-papel-grain py-14 sm:py-20 px-4 sm:px-6 border-b border-[#1C1B1A]/10">
          <div className="max-w-5xl mx-auto">
            <div className="rounded-3xl bg-white border border-[#14555A]/25 shadow-[0_18px_40px_-20px_rgba(28,27,26,0.28)] overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center">
                  <h2 className="font-display font-extrabold text-3xl sm:text-4xl leading-[1.08] text-[#1C1B1A]">
                    Com o bunkai desenhado você entende o kata que treina e para
                    de repetir movimento sem saber para que serve
                  </h2>

                  <ul className="mt-6 space-y-3.5">
                    {TRANSFORMACAO_CHECKS.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-[15px] sm:text-base text-[#1C1B1A]/90"
                      >
                        <span className="mt-0.5 w-5 h-5 rounded-full bg-[#1DB954] text-white flex items-center justify-center shrink-0">
                          <Check className="w-3.5 h-3.5 stroke-[3]" aria-hidden="true" />
                        </span>
                        <span className="leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8">
                    <CtaButton size="md">
                      Quero acessar agora e entender meus katas
                    </CtaButton>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-[#1C1B1A] flex items-center justify-center">
                  <ResilientImage
                    src={IMAGES.alunoDojo}
                    srcSet={IMAGES.alunoDojoSrcSet}
                    sizes="(max-width: 1024px) calc(100vw - 32px), 420px"
                    width={800}
                    height={589}
                    alt="Aluno estudando as fichas do Bunkai Visual no dojo"
                    loading="lazy"
                    decoding="async"
                    fit="contain"
                    wrapperClassName="w-full aspect-[800/589]"
                    className="!h-auto block"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Faixa de urgência do exame (fundo vermelho hanko) */}
        <section className="bg-[#B3271E] text-[#F7F2E7] py-14 sm:py-16 px-4 sm:px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[42px] leading-[1.08]">
              Seu próximo exame vai cobrar o kata. Você sabe explicar para que
              serve cada movimento?
            </h2>

            <p className="mt-3 text-base sm:text-lg font-medium text-[#F7F2E7]/90">
              Aproveite a oferta por tempo limitado
            </p>

            <div className="mt-7">
              <CountdownTimer />
            </div>

            <div className="mt-8 flex justify-center">
              <CtaButton>Quero acessar agora e usar hoje</CtaButton>
            </div>
          </div>
        </section>

        {/* 7. Para quem é (fundo papel) */}
        <section className="bg-[#F7F2E7] py-14 sm:py-20 px-4 sm:px-6 border-b border-[#1C1B1A]/10">
          <div className="max-w-5xl mx-auto">
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[42px] leading-[1.08] text-center text-[#1C1B1A] max-w-2xl mx-auto">
              O Bunkai Visual é ideal para você que deseja
            </h2>

            <div className="mt-9 sm:mt-11 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {PARA_QUEM_CARDS.map((card) => (
                <article
                  key={card.id}
                  className="bg-white rounded-2xl border border-[#14555A]/20 p-6 flex flex-col gap-2.5"
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-1 w-6 h-6 rounded-full bg-[#1DB954] text-white flex items-center justify-center shrink-0">
                      <Check className="w-4 h-4 stroke-[3]" aria-hidden="true" />
                    </span>
                    <h3 className="font-display font-bold text-2xl leading-tight text-[#1C1B1A]">
                      {card.title}
                    </h3>
                  </div>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#6B655C] pl-9">
                    {card.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Tudo o que você vai receber (fundo carvão) */}
        <section className="bg-carvao-sumi text-[#F7F2E7] py-14 sm:py-20 px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[44px] leading-[1.08] text-center text-[#F7F2E7]">
              Tudo o que você vai receber
            </h2>

            <div className="mt-8 sm:mt-10 rounded-3xl bg-[#252321] border border-[#C69A3A]/35 p-6 sm:p-10 shadow-2xl">
              <div className="text-center max-w-2xl mx-auto">
                <span className="inline-block text-xs font-bold tracking-[0.14em] uppercase text-[#C69A3A]">
                  ACESSO IMEDIATO
                </span>
                <h3 className="mt-2 font-display font-bold text-2xl sm:text-3xl leading-tight text-[#F7F2E7]">
                  Tudo foi organizado para ser simples e fácil de estudar.
                </h3>
                <p className="mt-2 text-sm sm:text-base text-[#F7F2E7]/80">
                  Você escolhe o kata e já vê a primeira aplicação na mesma hora.
                </p>
              </div>

              <div className="mt-7 max-w-2xl mx-auto">
                <ResilientImage
                  src={IMAGES.heroMockup}
                  srcSet={IMAGES.heroMockupSrcSet}
                  sizes="(max-width: 640px) calc(100vw - 80px), 672px"
                  width={640}
                  height={640}
                  alt="Mockup completo do Bunkai Visual Goju-Ryu"
                  loading="lazy"
                  decoding="async"
                  fit="contain"
                  wrapperClassName="w-full rounded-xl aspect-[4/3] sm:aspect-[16/10]"
                />
              </div>

              <ul className="mt-8 max-w-xl mx-auto space-y-3.5">
                {RECEBER_CHECKS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[15px] sm:text-base text-[#F7F2E7]"
                  >
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-[#1DB954] text-white flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 stroke-[3]" aria-hidden="true" />
                    </span>
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 9. Bônus (fundo papel) */}
        <section className="bg-papel-grain py-14 sm:py-20 px-4 sm:px-6 border-b border-[#1C1B1A]/10">
          <div className="max-w-5xl mx-auto">
            <div className="text-center max-w-2xl mx-auto">
              <p className="font-display font-extrabold text-2xl sm:text-3xl tracking-wide text-[#B3271E] uppercase">
                E NÃO PARA POR AÍ... TEM MAIS!
              </p>
              <h2 className="mt-1 font-display font-extrabold text-3xl sm:text-5xl leading-[1.05] text-[#1C1B1A]">
                Você também vai receber...
              </h2>
              <div className="mt-4 inline-block rounded-lg bg-[#B3271E] text-[#F7F2E7] px-4 py-1.5 font-display font-bold text-lg sm:text-xl tracking-wider uppercase">
                5 BÔNUS EXCLUSIVOS
              </div>
              <p className="mt-3 text-sm sm:text-base font-medium text-[#6B655C]">
                Bônus disponíveis somente no Plano Completo
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
              {BONUS_ITEMS.map((bonus, idx) => {
                const isLastOdd =
                  BONUS_ITEMS.length % 2 === 1 && idx === BONUS_ITEMS.length - 1;
                return (
                  <article
                    key={bonus.number}
                    className={`bg-white rounded-2xl border border-[#14555A]/20 overflow-hidden flex flex-col shadow-[0_10px_28px_-16px_rgba(28,27,26,0.28)] ${
                      isLastOdd ? 'md:col-span-2 md:max-w-xl md:mx-auto md:w-full' : ''
                    }`}
                  >
                    <div className="bg-[#B3271E] text-[#F7F2E7] px-5 py-2.5 text-center font-display font-bold text-lg tracking-wider uppercase">
                      BÔNUS #{bonus.number}
                    </div>

                    <div className="p-4 bg-[#F7F2E7]/60 border-b border-[#1C1B1A]/10">
                      <ResilientImage
                        src={bonus.image}
                        srcSet={bonus.srcSet}
                        sizes="(max-width: 768px) calc(100vw - 64px), 440px"
                        width={600}
                        height={600}
                        alt={`Bônus ${bonus.number}: ${bonus.title}`}
                        loading="lazy"
                        decoding="async"
                        fit="contain"
                        wrapperClassName="w-full aspect-[4/3] rounded-xl bg-white"
                      />
                    </div>

                    <div className="p-6 flex flex-col flex-1">
                      <h3 className="font-display font-extrabold text-2xl sm:text-[28px] leading-tight text-[#1C1B1A]">
                        {bonus.title}
                      </h3>
                      <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[#6B655C]">
                        {bonus.description}
                      </p>

                      <ul className="mt-4 space-y-2 flex-1">
                        {bonus.checks.map((check) => (
                          <li
                            key={check}
                            className="flex items-start gap-2.5 text-sm text-[#1C1B1A]/90"
                          >
                            <span className="mt-0.5 w-4 h-4 rounded-full bg-[#1DB954] text-white flex items-center justify-center shrink-0">
                              <Check className="w-3 h-3 stroke-[3]" aria-hidden="true" />
                            </span>
                            <span>{check}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 pt-4 border-t border-[#1C1B1A]/10 text-center">
                        <p className="text-sm sm:text-base font-bold text-[#1C1B1A] tabular-nums">
                          Valor:{' '}
                          <span className="line-through text-[#6B655C] font-semibold">
                            {bonus.value}
                          </span>{' '}
                          <span className="text-[#148A3D] font-extrabold uppercase">
                            GRÁTIS
                          </span>
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 10. Planos (fundo papel) */}
        <section
          id="planos"
          className="scroll-mt-6 bg-[#F7F2E7] py-14 sm:py-20 px-4 sm:px-6 border-b border-[#1C1B1A]/10"
        >
          <div className="max-w-5xl mx-auto">
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[#B3271E]">
                ÚLTIMA CHANCE — OFERTA TERMINA HOJE
              </p>
              <h2 className="mt-2 font-display font-extrabold text-3xl sm:text-5xl leading-[1.05] text-[#1C1B1A]">
                Escolha a opção ideal para você
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
              {/* Plano Básico (claro) */}
              <article className="bg-white rounded-3xl border border-[#14555A]/25 p-6 sm:p-8 flex flex-col shadow-[0_10px_28px_-16px_rgba(28,27,26,0.2)]">
                <div className="text-center">
                  <h3 className="font-display font-extrabold text-3xl text-[#1C1B1A] uppercase">
                    Plano Básico
                  </h3>
                </div>

                <div className="mt-5">
                  <ResilientImage
                    src={IMAGES.planoBasico}
                    srcSet={IMAGES.planoBasicoSrcSet}
                    sizes="(max-width: 768px) calc(100vw - 80px), 420px"
                    width={800}
                    height={589}
                    alt="Plano Básico Bunkai Visual Goju-Ryu"
                    loading="lazy"
                    decoding="async"
                    fit="contain"
                    wrapperClassName="w-full aspect-[4/3] rounded-xl bg-[#F7F2E7]/60"
                  />
                </div>

                <p className="mt-6 text-sm font-bold uppercase tracking-wide text-[#14555A]">
                  Você recebe:
                </p>

                <ul className="mt-3 space-y-2.5 flex-1">
                  {PLANO_BASICO_ITEMS.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[15px] text-[#1C1B1A]"
                    >
                      <span className="mt-0.5 w-5 h-5 rounded-full bg-[#1DB954] text-white flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5 stroke-[3]" aria-hidden="true" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 pt-5 border-t border-[#1C1B1A]/10 text-center">
                  <p className="text-sm text-[#6B655C] tabular-nums">
                    de <span className="line-through">R$37,90</span> por:
                  </p>
                  <p className="mt-1 font-display font-extrabold text-5xl sm:text-[56px] leading-none text-[#1C1B1A] tabular-nums">
                    R$17,90
                  </p>
                  <p className="mt-2 text-xs sm:text-sm font-medium text-[#6B655C]">
                    Pagamento único, sem mensalidades.
                  </p>
                </div>

                <div className="mt-6">
                  <CtaButton
                    fullWidth
                    pulse
                    onClick={() => setUpgradeModalOpen(true)}
                  >
                    QUERO O PLANO BÁSICO
                  </CtaButton>
                </div>

                <PaymentTrustRow />

                {/* Mini card em destaque abaixo do Plano Básico */}
                <div className="mt-5 rounded-2xl bg-[#B3271E]/10 border-2 border-[#B3271E]/40 px-4 py-3.5 text-center flex flex-col items-center gap-1.5">
                  <p className="text-sm font-extrabold text-[#B3271E] leading-snug">
                    92% das pessoas aproveitam a oferta abaixo:
                  </p>
                  <ArrowDown
                    className="w-5 h-5 text-[#B3271E] stroke-[2.75]"
                    aria-hidden="true"
                  />
                </div>
              </article>

              {/* Plano Completo (carvão, destaque MAIS VENDIDO) */}
              <article className="relative bg-[#1C1B1A] text-[#F7F2E7] rounded-3xl border-2 border-[#C69A3A] p-6 sm:p-8 flex flex-col shadow-[0_22px_48px_-18px_rgba(28,27,26,0.5)]">
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-[#B3271E] text-[#F7F2E7] px-5 py-1 text-xs font-extrabold tracking-widest uppercase shadow-md whitespace-nowrap">
                  MAIS VENDIDO
                </div>

                <div className="text-center pt-1">
                  <h3 className="font-display font-extrabold text-3xl sm:text-[34px] text-[#F7F2E7] uppercase">
                    Plano Completo
                  </h3>
                </div>

                <div className="mt-5">
                  <ResilientImage
                    src={IMAGES.planoCompleto}
                    srcSet={IMAGES.planoCompletoSrcSet}
                    sizes="(max-width: 768px) calc(100vw - 80px), 420px"
                    width={640}
                    height={640}
                    alt="Plano Completo Bunkai Visual Goju-Ryu com os 5 bônus"
                    loading="lazy"
                    decoding="async"
                    fit="contain"
                    wrapperClassName="w-full aspect-[4/3] rounded-xl bg-[#262422]"
                  />
                </div>

                <p className="mt-6 text-sm font-bold uppercase tracking-wide text-[#C69A3A]">
                  Tudo incluso no Plano Completo:
                </p>

                <ul className="mt-3 space-y-2.5 flex-1">
                  {PLANO_COMPLETO_ITEMS.map((item) => {
                    const isBonus = item.startsWith('Bônus');
                    return (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[15px] text-[#F7F2E7]"
                      >
                        <span className="mt-0.5 w-5 h-5 rounded-full bg-[#1DB954] text-white flex items-center justify-center shrink-0">
                          <Check className="w-3.5 h-3.5 stroke-[3]" aria-hidden="true" />
                        </span>
                        <span className={isBonus ? 'font-semibold text-[#E5C97B]' : ''}>
                          {item}
                        </span>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-7 pt-5 border-t border-[#F7F2E7]/15 text-center">
                  <p className="text-sm text-[#F7F2E7]/75 tabular-nums">
                    de <span className="line-through">R$57,90</span> por:
                  </p>
                  <p className="mt-1 font-display font-extrabold text-5xl sm:text-[56px] leading-none text-[#1DB954] tabular-nums">
                    R$27,90
                  </p>
                  <p className="mt-2 text-xs sm:text-sm font-medium text-[#F7F2E7]/80">
                    Pagamento único, sem mensalidades.
                  </p>
                </div>

                <div className="mt-6">
                  <CtaButton fullWidth pulse href={CHECKOUT_URLS.completo}>
                    QUERO O PLANO COMPLETO
                  </CtaButton>
                </div>

                <PaymentTrustRow dark />
              </article>
            </div>

            {/* Faixa de destaque abaixo dos cards */}
            <div className="mt-8 rounded-2xl bg-[#14555A] text-[#F7F2E7] px-5 py-4 text-center shadow-sm">
              <p className="text-base sm:text-lg font-bold">
                Por apenas <span className="text-[#E5C97B] tabular-nums">R$10,00</span>{' '}
                a mais você leva os 5 bônus.
              </p>
            </div>
          </div>
        </section>

        {/* 11. Depoimentos (fundo papel) */}
        <section className="bg-papel-grain py-14 sm:py-20 px-4 sm:px-6 border-b border-[#1C1B1A]/10">
          <div className="max-w-5xl mx-auto">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[42px] leading-[1.08] text-[#1C1B1A]">
                Quem já estuda com o Bunkai Visual aprova
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#6B655C]">
                Alunos, faixas pretas e quem voltou a treinar estudando os katas
                com o Bunkai Visual.
              </p>
              <p className="mt-2 text-xs font-medium text-[#6B655C]/85 italic">
                Depoimentos ilustrativos
              </p>
            </div>

            <div className="mt-9 grid grid-cols-1 md:grid-cols-3 gap-5">
              {DEPOIMENTOS.map((dep) => (
                <article
                  key={dep.id}
                  className="bg-white rounded-2xl border border-[#14555A]/20 p-6 flex flex-col justify-between gap-5 shadow-[0_8px_22px_-16px_rgba(28,27,26,0.22)]"
                >
                  <div>
                    <div
                      className="flex items-center gap-0.5 text-[#C69A3A]"
                      aria-label="5 de 5 estrelas"
                    >
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 fill-[#C69A3A] text-[#C69A3A]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#1C1B1A]/90">
                      “{dep.text}”
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#1C1B1A]/10 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#1C1B1A] text-[#E5C97B] font-display font-bold text-base flex items-center justify-center shrink-0">
                      {dep.initials}
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-bold text-[#1C1B1A] leading-tight">
                        {dep.name}
                      </p>
                      <p className="text-xs text-[#6B655C] leading-tight mt-0.5">
                        {dep.belt}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-9 flex justify-center">
              <CtaButton>QUERO MEU ACESSO AGORA</CtaButton>
            </div>
          </div>
        </section>

        {/* 12. Garantia (fundo papel) */}
        <section className="bg-[#F7F2E7] py-14 sm:py-20 px-4 sm:px-6 border-b border-[#1C1B1A]/10">
          <div className="max-w-3xl mx-auto rounded-3xl bg-white border border-[#C69A3A]/50 p-7 sm:p-11 flex flex-col sm:flex-row items-center gap-7 sm:gap-9 text-center sm:text-left shadow-[0_12px_30px_-18px_rgba(198,154,58,0.45)]">
            <GuaranteeSeal />

            <div>
              <h2 className="font-display font-extrabold text-3xl sm:text-[34px] leading-[1.08] text-[#1C1B1A]">
                Você tem 7 dias de garantia no Bunkai Visual Goju-Ryu
              </h2>
              <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#6B655C]">
                Se o material não fizer sentido para o seu treino, se as fichas
                não atenderem ao que você precisa, ou se simplesmente não quiser
                continuar, você pode solicitar o reembolso integral dentro de 7
                dias. Sem complicação e sem burocracia.
              </p>
            </div>
          </div>
        </section>

        {/* 13. Como é o acesso (fundo papel) */}
        <section className="bg-papel-grain py-14 sm:py-20 px-4 sm:px-6 border-b border-[#1C1B1A]/10">
          <div className="max-w-5xl mx-auto">
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[42px] leading-[1.08] text-center text-[#1C1B1A]">
              Como é o Acesso (Passo a Passo)
            </h2>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {ACCESS_STEPS.map((step) => (
                <article
                  key={step.number}
                  className="bg-white rounded-2xl border border-[#14555A]/20 p-6 flex flex-col items-center text-center gap-3"
                >
                  <div className="relative w-14 h-14 rounded-2xl bg-[#14555A] flex items-center justify-center">
                    {renderAccessIcon(step.icon)}
                    <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-[#B3271E] text-[#F7F2E7] text-xs font-extrabold flex items-center justify-center tabular-nums">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-2xl leading-tight text-[#1C1B1A]">
                    {step.number}. {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#6B655C]">
                    {step.description}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-9 flex justify-center">
              <CtaButton>QUERO ACESSAR AGORA</CtaButton>
            </div>
          </div>
        </section>

        {/* 14. Perguntas frequentes (fundo papel, acordeão) */}
        <section className="bg-[#F7F2E7] py-14 sm:py-20 px-4 sm:px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[42px] leading-[1.08] text-center text-[#1C1B1A]">
              Perguntas frequentes
            </h2>

            <div className="mt-9 space-y-3">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div
                    key={item.id}
                    className="rounded-2xl bg-white border border-[#14555A]/20 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                      aria-expanded={isOpen}
                      className="w-full px-5 py-4 sm:px-6 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#F7F2E7]/50 transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#14555A]/20"
                    >
                      <span className="font-semibold text-[15px] sm:text-base text-[#1C1B1A] leading-snug">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#14555A] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-1 text-sm sm:text-[15px] leading-relaxed text-[#6B655C] border-t border-[#1C1B1A]/8">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* 15. Rodapé (fundo carvão, texto papel pequeno) */}
      <footer className="bg-[#1C1B1A] text-[#F7F2E7]/80 py-10 px-4 sm:px-6 border-t border-[#C69A3A]/20">
        <div className="max-w-4xl mx-auto text-center space-y-3 text-xs sm:text-sm leading-relaxed">
          <p className="text-[#F7F2E7]/90">
            Bunkai Visual Goju-Ryu — 120 Aplicações dos 12 Katas. © 2026 Todos
            os direitos reservados. Este site não é afiliado ao Facebook, ao
            Google ou a nenhuma federação de karatê. Treine sempre com
            supervisão do seu sensei.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-[#C69A3A]">
            <button
              type="button"
              onClick={() => setLegalDoc('privacidade')}
              className="hover:underline underline-offset-4 cursor-pointer"
            >
              Política de Privacidade
            </button>
            <span aria-hidden="true" className="text-[#F7F2E7]/40">
              |
            </span>
            <button
              type="button"
              onClick={() => setLegalDoc('termos')}
              className="hover:underline underline-offset-4 cursor-pointer"
            >
              Termos de Uso
            </button>
            <span aria-hidden="true" className="text-[#F7F2E7]/40">
              |
            </span>
            <button
              type="button"
              onClick={() => setLegalDoc('contato')}
              className="hover:underline underline-offset-4 cursor-pointer"
            >
              Contato
            </button>
          </div>
        </div>
      </footer>

      {/* Mandatory Upgrade Pop-up */}
      <UpgradeModal
        open={upgradeModalOpen}
        onClose={() => setUpgradeModalOpen(false)}
      />

      {/* Ficha zoom lightbox (lazy-loaded on interaction) */}
      {lightboxIndex !== null && (
        <Suspense fallback={null}>
          <FichaLightbox
            fichas={CARROSSEL_FICHAS}
            activeIndex={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
            onChangeIndex={(idx) => setLightboxIndex(idx)}
          />
        </Suspense>
      )}

      {/* Footer legal info modal (lazy-loaded on interaction) */}
      {legalDoc !== null && (
        <Suspense fallback={null}>
          <LegalModal docType={legalDoc} onClose={() => setLegalDoc(null)} />
        </Suspense>
      )}
    </div>
  );
}
