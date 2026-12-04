import { BookOpen, Sparkles, PlayCircle, Trash2 } from 'lucide-react';
import { CategoryKey, MaterialItem } from '../data/emsaData';

interface MaterialCardProps {
  item: MaterialItem;
  categoryKey: CategoryKey;
  actionLabel: string;
  onOpen: (item: MaterialItem) => void;
  onDeleteCustom?: (id: string) => void;
}

export function MaterialCard({
  item,
  categoryKey,
  actionLabel,
  onOpen,
  onDeleteCustom,
}: MaterialCardProps) {
  const ActionIcon =
    categoryKey === 'manuales'
      ? BookOpen
      : categoryKey === 'limpieza'
      ? Sparkles
      : PlayCircle;

  return (
    <article className="bg-white border border-[#B0B7C4]/60 rounded-2xl p-4 flex flex-col justify-between gap-4 shadow-sm">
      <header className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between gap-2">
          {(item.duration || (item.equipment && item.equipment.length > 0)) && (
            <div className="flex flex-wrap items-center gap-1.5 text-xs font-label font-semibold text-[#232C38]/75 tabular-nums">
              {item.duration && <span>{item.duration}</span>}
              {item.duration && item.equipment && item.equipment.length > 0 && (
                <span aria-hidden="true">·</span>
              )}
              {item.equipment && item.equipment.length > 0 && (
                <span className="text-[#0067FF]">{item.equipment.join(' / ')}</span>
              )}
            </div>
          )}
          {item.isCustom && onDeleteCustom && (
            <button
              type="button"
              onClick={() => onDeleteCustom(item.id)}
              aria-label={`Eliminar ${item.title}`}
              className="inline-flex items-center justify-center min-w-[36px] min-h-[36px] rounded-lg text-[#232C38]/60 hover:text-red-600 hover:bg-[#EBEDF0] transition-colors"
            >
              <Trash2 className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <h3 className="font-title text-[17px] leading-[22px] font-bold text-[#232C38]">
          {item.title}
        </h3>
        <p className="font-body text-[14px] leading-[21px] text-[#232C38]/85 text-pretty">
          {item.desc}
        </p>
      </header>

      <footer className="pt-1">
        <button
          type="button"
          onClick={() => onOpen(item)}
          className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-2 rounded-xl bg-[#0067FF] text-white font-label text-[15px] font-semibold transition-all duration-150 hover:bg-[#0057DB] active:scale-[0.99] whitespace-nowrap shrink-0"
        >
          <ActionIcon className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span>{actionLabel}</span>
        </button>
      </footer>
    </article>
  );
}
