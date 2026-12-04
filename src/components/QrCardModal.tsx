import { useEffect, useState } from 'react';
import { Check, Download, QrCode, Share2, X } from 'lucide-react';
import { STITCH_ASSETS } from '../data/emsaData';
import { QrCodeSvg } from './QrCodeSvg';
import { ResilientImage } from './ResilientImage';

interface QrCardModalProps {
  isOpen: boolean;
  publicUrl: string;
  onClose: () => void;
}

export function QrCardModal({ isOpen, publicUrl, onClose }: QrCardModalProps) {
  const [copied, setCopied] = useState(false);
  const [svgData, setSvgData] = useState<string>('');

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopy = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(publicUrl).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadSvg = () => {
    if (!svgData) return;
    const blob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'emsa-clic-qr.svg';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#232C38]/55 backdrop-blur-[2px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="qr-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-[380px] flex flex-col gap-3">
        {/* Close row */}
        <div className="flex justify-end">
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar tarjeta QR"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white text-[#232C38] shadow-md hover:bg-[#EBEDF0] transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Exact Stitch EMSA Clic — Código QR Escaneable Card */}
        <article className="w-full bg-white border border-[#B0B7C4]/60 rounded-3xl overflow-hidden shadow-xl flex flex-col">
          {/* Cabecera azul con logo oficial */}
          <header className="bg-[#0067FF] px-6 py-4 flex flex-col items-center gap-1 text-center">
            <ResilientImage
              src={STITCH_ASSETS.emsaLogo}
              alt="Electrónica Médica 50 Años"
              className="h-7 w-auto object-contain"
              fallbackKind="logo"
            />
            <h2
              id="qr-modal-title"
              className="font-display text-[20px] leading-[26px] font-bold text-white pt-1"
            >
              EMSA Clic
            </h2>
            <p className="font-body text-[12px] leading-[16px] font-semibold text-white/95">
              Biblioteca Virtual y Centro de Capacitación
            </p>
          </header>

          {/* Bloque QR grande para escanear */}
          <div className="p-6 flex flex-col items-center gap-4 bg-white">
            <div className="w-56 h-56 p-4 bg-white rounded-2xl border-2 border-[#0067FF]/20 shadow-sm flex items-center justify-center">
              <QrCodeSvg
                url={publicUrl}
                className="w-full h-full"
                ariaLabel="Código QR escaneable de EMSA Clic"
                onSvgReady={setSvgData}
              />
            </div>

            <div className="flex flex-col items-center gap-1.5 text-center w-full">
              <div className="inline-flex items-center gap-1.5 text-[#232C38] font-label text-[12px] font-semibold">
                <QrCode className="w-4 h-4 text-[#0067FF]" aria-hidden="true" />
                <span>Escanea con tu celular · Sin cuenta</span>
              </div>
              <p className="font-mono text-[12px] leading-[16px] font-medium text-[#232C38] pt-1 break-all">
                {publicUrl}
              </p>
            </div>

            {/* Action buttons */}
            <div className="w-full flex gap-2 pt-1">
              <button
                type="button"
                onClick={handleCopy}
                className="flex-1 inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 py-2 rounded-xl bg-[#0067FF] text-white font-label text-[13px] font-semibold hover:bg-[#0057DB] transition-colors whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Copiado</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-4 h-4" aria-hidden="true" />
                    <span>Copiar enlace</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleDownloadSvg}
                disabled={!svgData}
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-xl bg-[#EBEDF0] text-[#232C38] font-label text-[13px] font-semibold hover:bg-[#B0B7C4]/40 transition-colors disabled:opacity-50 whitespace-nowrap"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>SVG</span>
              </button>
            </div>
          </div>

          {/* Pie informativo */}
          <footer className="bg-[#EBEDF0] px-4 py-2.5 text-center border-t border-[#B0B7C4]/40">
            <p className="font-body text-[12px] leading-[16px] text-[#232C38]/85">
              Manuales · Limpieza · Elastografía y Grasa Hepática
            </p>
          </footer>
        </article>
      </div>
    </div>
  );
}
