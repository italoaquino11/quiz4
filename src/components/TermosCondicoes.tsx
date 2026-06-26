import React from 'react';
import { ChevronLeft } from 'lucide-react';

interface TermosCondicoesProps {
  accepted: boolean;
  onToggleAccept: () => void;
  onNext: () => void;
  onBack: () => void;
  errorMsg?: string;
}

export default function TermosCondicoes({ accepted, onToggleAccept, onNext, onBack, errorMsg }: TermosCondicoesProps) {
  // Use the newly generated beautiful sport running athlete image
  const imageUrl = "https://i.ibb.co/VchYbHx5/Whats-App-Image-2026-04-14-at-12-56-28.jpg";

  return (
    <div className="w-full max-w-xl mx-auto flex flex-col items-center text-center text-white pb-10 px-4" id="terms-step-view">
      
      {/* Sprint final */}
      <div className="flex flex-col items-center mb-6" id="sprint-final-header">
        <span className="text-[#FF5D22] font-semibold text-xs tracking-wider uppercase mb-2">
          Sprint final
        </span>
        {/* Three capsule progress bars */}
        <div className="flex items-center gap-1.5 w-32" id="capsules-progress">
          <div className="h-1.5 flex-1 bg-[#FF5D22] rounded-full" />
          <div className="h-1.5 flex-1 bg-[#FF5D22] rounded-full" />
          <div className="h-1.5 flex-1 bg-neutral-800 rounded-full" />
        </div>
      </div>

      {/* Large beautiful titles */}
      <h2 className="font-sans font-black text-2xl md:text-3xl lg:text-3.5xl text-white tracking-tight leading-tight">
        Termos e condições Último passo!
      </h2>
      <p className="text-neutral-400 text-xs md:text-sm mt-1 mb-6">
        Aceite os termos para finalizar
      </p>

      {/* Dynamic graphic of the athletic runner (real person image) */}
      <div className="relative w-48 h-48 my-2 flex items-center justify-center overflow-hidden rounded-full border-2 border-[#FF5D22]/30 shadow-[0_8px_32px_rgba(255,93,34,0.25)]" id="runner-glow-backdrop">
        {/* Radial orange accent background */}
        <div className="absolute inset-0 bg-neutral-950" />
        
        {/* Rendered graphic of a real person running */}
        <img
          src={imageUrl}
          alt="Athlete Running"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover relative z-10 opacity-90 transition-all hover:scale-105 duration-300"
          id="running-athlete-img-view"
        />

        {/* Small energetic beacon point */}
        <div className="absolute bottom-4 right-1/2 translate-x-1/2 w-2 h-2 bg-orange-500 rounded-full blur-[0.5px] animate-ping z-20" />
      </div>

      {/* Accordion White Card Container for checkbox strictly as shown in the image */}
      <button
        type="button"
        onClick={onToggleAccept}
        className="text-left w-full max-w-md bg-white text-neutral-900 rounded-2xl p-5 md:p-6 shadow-2xl border border-white hover:border-[#FF5D22] transition-all duration-200 cursor-pointer flex items-start gap-4 mt-4"
        id="termos-white-card"
      >
        {/* Toggle dot circle */}
        <div className="mt-1 shrink-0">
          <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
            accepted ? 'border-[#FF5D22] bg-[#FF5D22]' : 'border-neutral-300 bg-white'
          }`}>
            {accepted && <div className="w-2.5 h-2.5 rounded-full bg-white" />}
          </div>
        </div>

        {/* Text Area */}
        <div className="space-y-1">
          <h3 className="font-extrabold text-neutral-900 text-sm md:text-base leading-snug">
            Aceito os termos e condições
          </h3>
          <p className="text-neutral-600 text-[11px] leading-relaxed">
            Declaro que todas as informações fornecidas são verdadeiras e autorizo o uso para fins de treinamento personalizado. Estou ciente de que devo consultar um médico antes de iniciar qualquer programa de exercícios.
          </p>
        </div>
      </button>

      {/* Subtext info under card */}
      <div className="mt-4 space-y-1.5" id="terms-error-wrapper">
        {!accepted ? (
          <p className="text-neutral-500 font-mono text-[10px]">
            É necessário aceitar os termos para continuar
          </p>
        ) : (
          <p className="text-green-500 font-mono text-[10px] flex items-center justify-center gap-1">
            ✓ Termos aceitos com sucesso!
          </p>
        )}
        
        {errorMsg && (
          <p className="text-[#FF5D22] font-bold text-xs animate-bounce">
            {errorMsg}
          </p>
        )}

        <h4 className="text-white font-black text-md md:text-lg tracking-tight mt-1">
          Sua avaliação está quase pronta
        </h4>
      </div>

      {/* Custom matching Footer Control from the image */}
      <div className="w-full max-w-md flex items-center gap-4 mt-6" id="terms-buttons-row">
        {/* Rounded minimal back arrow */}
        <button
          type="button"
          onClick={onBack}
          className="w-12 h-12 rounded-xl bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800 flex items-center justify-center transition-colors shrink-0 cursor-pointer"
          id="btn-terms-back"
        >
          <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
        </button>

        {/* PRÓXIMO Button in Orange */}
        <button
          type="button"
          onClick={onNext}
          className="flex-1 bg-[#FF2E00] hover:bg-[#FF4A09] text-white py-4 rounded-xl font-bold text-sm tracking-widest uppercase transition-all transform active:scale-98 shadow-md shadow-[#FF5D22]/20 cursor-pointer"
          id="btn-terms-submit"
        >
          Próximo
        </button>
      </div>

    </div>
  );
}
