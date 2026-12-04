import { useState } from 'react';
import { BookOpen, PlayCircle, Sparkles } from 'lucide-react';

export type ImageFallbackKind = 'logo' | 'manuales' | 'limpieza' | 'videos' | 'hri';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackKind: ImageFallbackKind;
}

export function ResilientImage({ src, alt, className = '', fallbackKind }: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!hasError && src) {
    return (
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        className={className}
        onError={() => setHasError(true)}
      />
    );
  }

  if (fallbackKind === 'logo') {
    return (
      <div className="inline-flex items-center gap-2 text-white select-none">
        <span className="inline-flex items-center justify-center w-8 h-8 rounded bg-white text-[#0067FF] font-display font-extrabold text-sm tracking-tight">
          EM
        </span>
        <div className="flex flex-col leading-none">
          <span className="font-display font-extrabold text-sm tracking-tight text-white">
            Electrónica Médica
          </span>
          <span className="font-label font-semibold text-[11px] text-white/90">
            50 Años · EMSA
          </span>
        </div>
      </div>
    );
  }

  if (fallbackKind === 'hri') {
    return (
      <div className="w-full rounded-lg border border-[#B0B7C4]/50 bg-white p-4 flex flex-col gap-3">
        <div className="flex items-center justify-between border-b border-[#EBEDF0] pb-2">
          <span className="font-headline font-bold text-sm text-[#232C38]">
            Índice Hepatorrenal (HRI) — Referencia Rápida
          </span>
          <span className="font-mono text-xs text-[#0067FF]">EMSA</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
          <div className="p-3 rounded-lg bg-[#EBEDF0]/60 border border-[#B0B7C4]/40">
            <div className="font-mono font-semibold text-[#0067FF]">0.8 – 1.2</div>
            <div className="font-title font-bold text-[#232C38] mt-1">Normal</div>
            <div className="text-[#232C38]/80 mt-0.5">Sin esteatosis hepática</div>
          </div>
          <div className="p-3 rounded-lg bg-[#49A3FF]/15 border border-[#49A3FF]/40">
            <div className="font-mono font-semibold text-[#0067FF]">&gt; 1.3 – 1.5</div>
            <div className="font-title font-bold text-[#232C38] mt-1">Esteatosis leve</div>
            <div className="text-[#232C38]/80 mt-0.5">Sospecha inicial</div>
          </div>
          <div className="p-3 rounded-lg bg-[#0067FF]/10 border border-[#0067FF]/40">
            <div className="font-mono font-semibold text-[#0067FF]">&gt; 2.0</div>
            <div className="font-title font-bold text-[#232C38] mt-1">Significativa</div>
            <div className="text-[#232C38]/80 mt-0.5">Infiltración marcada</div>
          </div>
        </div>
      </div>
    );
  }

  const IconComp =
    fallbackKind === 'manuales' ? BookOpen : fallbackKind === 'limpieza' ? Sparkles : PlayCircle;

  return (
    <div
      className="w-full h-full flex items-center justify-center bg-[#0067FF]/10 text-[#0067FF]"
      aria-label={alt}
    >
      <IconComp className="w-6 h-6" aria-hidden="true" />
    </div>
  );
}
