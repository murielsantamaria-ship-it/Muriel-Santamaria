import { FormEvent, useEffect, useState } from 'react';
import { PlusCircle, RotateCcw, ShieldCheck, Trash2, X } from 'lucide-react';
import { CategoryKey, CATEGORIES, MaterialItem } from '../data/emsaData';

interface AdminModalProps {
  isOpen: boolean;
  materials: Record<CategoryKey, MaterialItem[]>;
  onClose: () => void;
  onAddMaterial: (category: CategoryKey, item: MaterialItem) => void;
  onDeleteCustomMaterial: (category: CategoryKey, id: string) => void;
  onResetCatalog: () => void;
}

export function AdminModal({
  isOpen,
  materials,
  onClose,
  onAddMaterial,
  onDeleteCustomMaterial,
  onResetCatalog,
}: AdminModalProps) {
  const [category, setCategory] = useState<CategoryKey>('manuales');
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [duration, setDuration] = useState('');
  const [equipmentInput, setEquipmentInput] = useState('');
  const [externalUrl, setExternalUrl] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const customMaterials: { category: CategoryKey; item: MaterialItem }[] = [];
  (['manuales', 'limpieza', 'videos'] as CategoryKey[]).forEach((cat) => {
    (materials[cat] || []).forEach((item) => {
      if (item.isCustom) {
        customMaterials.push({ category: cat, item });
      }
    });
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanTitle = title.trim();
    const cleanDesc = desc.trim();
    if (!cleanTitle || !cleanDesc) return;

    const equipmentList = equipmentInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const newItem: MaterialItem = {
      id: `custom_${Date.now()}`,
      title: cleanTitle,
      desc: cleanDesc,
      duration: duration.trim() || 'Guía · EMSA',
      equipment: equipmentList.length > 0 ? equipmentList : undefined,
      externalUrl: externalUrl.trim() || undefined,
      content: [
        'Material agregado desde la vista de administración de EMSA Clic.',
        cleanDesc,
      ],
      isCustom: true,
    };

    onAddMaterial(category, newItem);
    setTitle('');
    setDesc('');
    setDuration('');
    setEquipmentInput('');
    setExternalUrl('');
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#232C38]/50 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white w-full max-w-lg rounded-t-3xl sm:rounded-2xl border border-[#B0B7C4]/60 shadow-xl flex flex-col max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-[#EBEDF0]">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#0067FF]" aria-hidden="true" />
            <h2
              id="admin-title"
              className="font-headline text-[20px] leading-[26px] font-bold text-[#232C38]"
            >
              Administración EMSA
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar panel de administración"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#EBEDF0] text-[#232C38] hover:bg-[#B0B7C4]/40 transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex flex-col gap-5">
          <div className="bg-[#EBEDF0] rounded-xl p-4 border border-[#B0B7C4]/40">
            <p className="font-body text-[14px] leading-[21px] text-[#232C38]">
              Solo la administradora de EMSA puede agregar o editar materiales. La consulta sigue siendo 100% pública y sin inicio de sesión.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="input-category"
                className="font-label text-[15px] font-semibold text-[#232C38]"
              >
                Categoría
              </label>
              <select
                id="input-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as CategoryKey)}
                className="w-full min-h-[48px] rounded-xl border border-[#B0B7C4] bg-white px-4 font-body text-[14px] text-[#232C38] focus:border-[#0067FF]"
              >
                <option value="manuales">Manuales de usuario</option>
                <option value="limpieza">Limpieza y desinfección</option>
                <option value="videos">Videos y tutoriales</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="input-title"
                className="font-label text-[15px] font-semibold text-[#232C38]"
              >
                Título del material
              </label>
              <input
                id="input-title"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ej. Guía de mantenimiento preventivo"
                className="w-full min-h-[48px] rounded-xl border border-[#B0B7C4] bg-white px-4 font-body text-[14px] text-[#232C38] focus:border-[#0067FF]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="input-duration"
                  className="font-label text-[13px] font-semibold text-[#232C38]"
                >
                  Formato / extensión (opcional)
                </label>
                <input
                  id="input-duration"
                  type="text"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  placeholder="Ej. PDF · 12 págs."
                  className="w-full min-h-[44px] rounded-xl border border-[#B0B7C4] bg-white px-3.5 font-body text-[14px] text-[#232C38] focus:border-[#0067FF]"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="input-equipment"
                  className="font-label text-[13px] font-semibold text-[#232C38]"
                >
                  Equipo(s) (opcional)
                </label>
                <input
                  id="input-equipment"
                  type="text"
                  value={equipmentInput}
                  onChange={(e) => setEquipmentInput(e.target.value)}
                  placeholder="Ej. Affiniti, EPIQ"
                  className="w-full min-h-[44px] rounded-xl border border-[#B0B7C4] bg-white px-3.5 font-body text-[14px] text-[#232C38] focus:border-[#0067FF]"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="input-desc"
                className="font-label text-[15px] font-semibold text-[#232C38]"
              >
                Breve descripción
              </label>
              <textarea
                id="input-desc"
                rows={2}
                required
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                placeholder="Describe en una línea qué aprenderá el personal..."
                className="w-full rounded-xl border border-[#B0B7C4] bg-white p-3.5 font-body text-[14px] text-[#232C38] focus:border-[#0067FF]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="input-url"
                className="font-label text-[13px] font-semibold text-[#232C38]"
              >
                Enlace a PDF o video (opcional)
              </label>
              <input
                id="input-url"
                type="url"
                value={externalUrl}
                onChange={(e) => setExternalUrl(e.target.value)}
                placeholder="https://..."
                className="w-full min-h-[44px] rounded-xl border border-[#B0B7C4] bg-white px-3.5 font-body text-[14px] text-[#232C38] focus:border-[#0067FF]"
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-xl bg-[#0067FF] text-white font-label text-[15px] font-semibold hover:bg-[#0057DB] transition-colors"
            >
              <PlusCircle className="w-5 h-5" aria-hidden="true" />
              <span>Agregar material</span>
            </button>
          </form>

          {customMaterials.length > 0 && (
            <div className="border-t border-[#EBEDF0] pt-4 flex flex-col gap-2.5">
              <div className="flex items-center justify-between">
                <h3 className="font-title text-[15px] font-bold text-[#232C38]">
                  Materiales agregados ({customMaterials.length})
                </h3>
                <button
                  type="button"
                  onClick={onResetCatalog}
                  className="inline-flex items-center gap-1.5 text-xs font-label font-semibold text-[#0067FF] hover:underline"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Restaurar catálogo</span>
                </button>
              </div>
              <div className="flex flex-col gap-2">
                {customMaterials.map(({ category: cat, item }) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-2 p-3 rounded-xl bg-[#EBEDF0]/60 border border-[#B0B7C4]/40"
                  >
                    <div className="min-w-0">
                      <p className="font-label text-xs text-[#0067FF] font-semibold">
                        {CATEGORIES[cat].shortTitle}
                      </p>
                      <p className="font-title text-sm font-bold text-[#232C38] truncate">
                        {item.title}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onDeleteCustomMaterial(cat, item.id)}
                      aria-label={`Eliminar ${item.title}`}
                      className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#232C38]/70 hover:text-red-600 hover:bg-white transition-colors shrink-0"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
