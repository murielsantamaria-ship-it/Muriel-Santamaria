import { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, Printer, X } from 'lucide-react';
import { MaterialItem } from '../data/emsaData';
import { ResilientImage } from './ResilientImage';

interface MaterialViewerModalProps {
  isOpen: boolean;
  badgeLabel: string;
  item: MaterialItem | null;
  onClose: () => void;
}

export function MaterialViewerModal({
  isOpen,
  badgeLabel,
  item,
  onClose,
}: MaterialViewerModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen || !item) return null;

  const handleCopySummary = () => {
    const lines = [
      item.title,
      item.desc,
      '',
      ...(item.content || []),
    ].join('\n');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(lines).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#232C38]/50 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="viewer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white w-full max-w-2xl rounded-t-3xl sm:rounded-2xl border border-[#B0B7C4]/60 shadow-xl flex flex-col max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-[#EBEDF0]">
          <div className="flex items-center gap-2 text-xs font-label font-semibold text-[#232C38]/80 min-w-0">
            <span className="text-[#0067FF]">{badgeLabel}</span>
            {item.duration && (
              <>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums truncate">{item.duration}</span>
              </>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar material"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#EBEDF0] text-[#232C38] hover:bg-[#B0B7C4]/40 transition-colors shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto flex flex-col gap-4">
          <h2
            id="viewer-title"
            className="font-headline text-[20px] leading-[26px] font-bold text-[#232C38] text-balance"
          >
            {item.title}
          </h2>
          <p className="font-body text-[15px] leading-[22px] text-[#232C38]/85 text-pretty">
            {item.desc}
          </p>

          {item.imageUrl && (
            <div className="rounded-xl overflow-hidden border border-[#B0B7C4]/40 bg-white">
              <ResilientImage
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-auto object-contain"
                fallbackKind="hri"
              />
            </div>
          )}

          {/* Summary points */}
          <div className="bg-[#EBEDF0]/70 rounded-xl p-4 flex flex-col gap-2.5 border border-[#B0B7C4]/30">
            {item.content.map((line, idx) => (
              <p key={idx} className="font-body text-[14px] leading-[21px] text-[#232C38]">
                {line}
              </p>
            ))}
          </div>

          {/* Structured Clinical / Technical Reference Sections */}
          {item.structuredSections?.map((sec, idx) => (
            <section
              key={idx}
              className="rounded-xl border border-[#B0B7C4]/50 bg-white p-4 flex flex-col gap-3"
            >
              <h3 className="font-headline text-[15px] font-bold text-[#0067FF]">
                {sec.heading}
              </h3>

              {sec.items && (
                <ul className="flex flex-col gap-2">
                  {sec.items.map((bullet, bIdx) => (
                    <li
                      key={bIdx}
                      className="flex items-start gap-2.5 font-body text-[14px] leading-[21px] text-[#232C38]"
                    >
                      <span
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-[#0067FF] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}

              {sec.table && (
                <div className="overflow-x-auto -mx-1 px-1">
                  <table className="w-full text-left border-collapse text-[13px]">
                    <thead>
                      <tr className="border-b border-[#B0B7C4]/50 text-[#232C38]/75 font-label font-semibold">
                        {sec.table.headers.map((header, hIdx) => (
                          <th key={hIdx} className="py-2 pr-3 whitespace-nowrap">
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EBEDF0]">
                      {sec.table.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`py-2.5 pr-3 align-top ${
                                cIdx === 0
                                  ? 'font-mono font-medium text-[#0067FF] whitespace-nowrap tabular-nums'
                                  : 'font-body text-[#232C38]'
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ))}

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
            {item.externalUrl && (
              <a
                href={item.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-2.5 rounded-xl bg-[#0067FF] text-white font-label text-[15px] font-semibold hover:bg-[#0057DB] transition-colors whitespace-nowrap"
              >
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
                <span>Abrir recurso externo</span>
              </a>
            )}

            {item.imageUrl && (
              <a
                href={item.imageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-2.5 rounded-xl bg-[#0067FF] text-white font-label text-[15px] font-semibold hover:bg-[#0057DB] transition-colors whitespace-nowrap"
              >
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
                <span>Ver imagen completa</span>
              </a>
            )}

            <button
              type="button"
              onClick={handleCopySummary}
              className="flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-2.5 rounded-xl bg-[#EBEDF0] text-[#232C38] border border-[#B0B7C4]/60 font-label text-[14px] font-semibold hover:bg-[#B0B7C4]/30 transition-colors whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#0067FF]" aria-hidden="true" />
                  <span>Resumen copiado</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>Copiar guía</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-2.5 rounded-xl bg-white text-[#232C38] border border-[#B0B7C4] font-label text-[14px] font-semibold hover:bg-[#EBEDF0]/60 transition-colors whitespace-nowrap"
            >
              <Printer className="w-4 h-4" aria-hidden="true" />
              <span>Imprimir / PDF</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
