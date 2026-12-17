import React, { useState, useEffect } from 'react';
import { getCheckoutUrlWithUtms } from './data/offerData';
import { QuizLandingPage } from './components/QuizLandingPage';
import { HeaderBanner } from './components/HeaderBanner';
import { HeroSection } from './components/HeroSection';
import { PainGridSection } from './components/PainGridSection';
import { NeuroPulseSimulator } from './components/NeuroPulseSimulator';
import { NeuroComparisonSection } from './components/NeuroComparisonSection';
import { ProductModulesSection } from './components/ProductModulesSection';
import { AuthorSection } from './components/AuthorSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { PricingOfferSection } from './components/PricingOfferSection';
import { GuaranteeSection } from './components/GuaranteeSection';
import { FaqSection } from './components/FaqSection';
import { FooterSection } from './components/FooterSection';
import { FloatingCtaBar } from './components/FloatingCtaBar';
import { WhatsAppButton } from './components/WhatsAppButton';
import { FloatingSocialProof } from './components/FloatingSocialProof';
import { Brain, ArrowLeft } from 'lucide-react';

export default function App() {
  const [currentView, setCurrentView] = useState<'quiz' | 'sales'>(() => {
    // Check if URL has ?page=sales or ?v=sales to land directly on sales page
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('page') === 'sales' || params.get('v') === 'sales' || params.get('vsl') === 'true') {
        return 'sales';
      }
    }
    return 'quiz'; // Default to Top of Funnel Quiz Page
  });

  const [fromQuizRedirect, setFromQuizRedirect] = useState<boolean>(false);

  const handleCtaClick = () => {
    // Trigger Meta Pixel InitiateCheckout event
    if (typeof window !== 'undefined' && (window as any).fbq) {
      (window as any).fbq('track', 'InitiateCheckout', {
        value: 17.90,
        currency: 'BRL',
        content_name: 'Método Antes da Explosão',
      });
    }
    // Direct redirection to official secure checkout URL with preserved UTM params
    window.location.href = getCheckoutUrlWithUtms();
  };

  const handleGoToSalesPage = () => {
    setCurrentView('sales');
    setFromQuizRedirect(true);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleGoToQuizPage = () => {
    setCurrentView('quiz');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // If in quiz view mode, render dedicated Top of Funnel Quiz Landing Page
  if (currentView === 'quiz') {
    return (
      <QuizLandingPage
        onGoToSalesPage={handleGoToSalesPage}
        onDirectCheckout={handleCtaClick}
      />
    );
  }

  // If in sales view mode, render full 10-step Sales Page
  return (
    <div className="min-h-screen bg-black text-white font-sans antialiased selection:bg-red-600 selection:text-white">
      {/* Sticky Header Banner */}
      <HeaderBanner onCtaClick={handleCtaClick} />

      {/* Top Banner indicating quiz completion if coming from quiz */}
      {fromQuizRedirect && (
        <div className="bg-gradient-to-r from-red-950 via-zinc-900 to-red-950 border-b border-red-500/40 py-2.5 px-4 text-center text-xs font-medium text-white flex items-center justify-center gap-2">
          <Brain className="w-4 h-4 text-red-500 animate-pulse shrink-0" />
          <span>✨ <strong>Diagnóstico Mapeado:</strong> Sua Trilha de Escuta do Audiobook "Antes da Explosão" está reservada por apenas <strong>R$ 17,90</strong>.</span>
          <button
            onClick={handleGoToQuizPage}
            className="ml-2 text-white/70 hover:text-white underline text-[11px] font-mono shrink-0 flex items-center gap-1 cursor-pointer"
          >
            <ArrowLeft className="w-3 h-3" /> Refazer Quiz
          </button>
        </div>
      )}

      {/* Main Sales Page Sections - Strict 10-Step High Converting Structure */}
      <main>
        {/* 1️⃣ Above the Fold: Hook, Headline, Subheadline, Capa do Produto, Preço e CTA */}
        <HeroSection onCtaClick={handleCtaClick} />

        {/* 2️⃣ Identificação: Checklist de Sintomas & Autodiagnóstico ("Isso é você?") */}
        <PainGridSection onCtaClick={handleCtaClick} />

        {/* 3️⃣ Autoridade / Mecanismo Biológico: Isabella Xavier & Simulador do Batimento/Gatilho */}
        <AuthorSection />
        <NeuroPulseSimulator onCtaClick={handleCtaClick} />

        {/* 4️⃣ Transformação: Comparativo Antes x Depois no Relacionamento */}
        <NeuroComparisonSection onCtaClick={handleCtaClick} />

        {/* 5️⃣ O que está incluso: Apresentação da Oferta (Audiobook Principal + Módulos) */}
        <ProductModulesSection onCtaClick={handleCtaClick} />

        {/* 6️⃣ Prova Social: Depoimentos Reais & Casos de Sucesso */}
        <TestimonialsSection onCtaClick={handleCtaClick} />

        {/* 7️⃣ Quebra de Objeções: Perguntas Frequentes & Respostas Diretas */}
        <FaqSection onCtaClick={handleCtaClick} />

        {/* 8️⃣ Garantia: 7 Dias de Risco Zero */}
        <GuaranteeSection onCtaClick={handleCtaClick} />

        {/* 9️⃣ Oferta Final + CTA: Resumo do Kit + R$ 17,90 + Botão de Compra */}
        <PricingOfferSection onCtaClick={handleCtaClick} />
      </main>

      {/* 🔟 Rodapé de Confiança */}
      <FooterSection />

      {/* Floating Bottom Sticky Bar */}
      <FloatingCtaBar onCtaClick={handleCtaClick} />

      {/* Live Social Proof Popup Notifications */}
      <FloatingSocialProof onCtaClick={handleCtaClick} />

      {/* WhatsApp Floating Button */}
      <WhatsAppButton />
    </div>
  );
}

