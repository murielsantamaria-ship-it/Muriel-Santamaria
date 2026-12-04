import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  ChevronRight,
  HeartPulse,
  Home,
  Lock,
  PlayCircle,
  QrCode,
  Search,
  Share2,
  Sparkles,
  X,
} from 'lucide-react';
import {
  CATEGORIES,
  CategoryKey,
  DEFAULT_MATERIALS,
  MaterialItem,
  STITCH_ASSETS,
} from './data/emsaData';
import { AdminModal } from './components/AdminModal';
import { MaterialCard } from './components/MaterialCard';
import { MaterialViewerModal } from './components/MaterialViewerModal';
import { QrCardModal } from './components/QrCardModal';
import { QrCodeSvg } from './components/QrCodeSvg';
import { ResilientImage } from './components/ResilientImage';

type ActiveView = 'home' | CategoryKey;

const STORAGE_KEY = 'emsa_clic_materials_v5';
const EQUIPMENT_FILTERS = ['Todos', 'Affiniti', 'EPIQ', '5500', 'InnoSight'] as const;

function loadInitialMaterials(): Record<CategoryKey, MaterialItem[]> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<Record<CategoryKey, MaterialItem[]>>;
      if (parsed && typeof parsed === 'object') {
        const mergeCategory = (key: CategoryKey): MaterialItem[] => {
          const savedList = Array.isArray(parsed[key]) ? parsed[key]! : [];
          const customItems = savedList.filter((item) => item && item.isCustom);
          return [...customItems, ...DEFAULT_MATERIALS[key]];
        };
        return {
          manuales: mergeCategory('manuales'),
          limpieza: mergeCategory('limpieza'),
          videos: mergeCategory('videos'),
        };
      }
    }
  } catch {
    // Fallback to default catalog
  }
  return DEFAULT_MATERIALS;
}

export default function App() {
  const [materials, setMaterials] = useState<Record<CategoryKey, MaterialItem[]>>(loadInitialMaterials);
  const [activeView, setActiveView] = useState<ActiveView>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [equipmentFilter, setEquipmentFilter] = useState<string>('Todos');

  const [viewerState, setViewerState] = useState<{
    isOpen: boolean;
    badgeLabel: string;
    item: MaterialItem | null;
  }>({ isOpen: false, badgeLabel: '', item: null });

  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);
  const [copiedInline, setCopiedInline] = useState(false);

  const qrSectionRef = useRef<HTMLElement | null>(null);

  const publicUrl = useMemo(() => {
    if (
      typeof window !== 'undefined' &&
      (window.location.protocol === 'http:' || window.location.protocol === 'https:')
    ) {
      return `${window.location.origin}${window.location.pathname}`;
    }
    return 'https://emsaclic.emsa.mx';
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(materials));
    } catch {
      // Ignore storage quota errors
    }
  }, [materials]);

  const totalCount = useMemo(() => {
    return (
      (materials.manuales?.length || 0) +
      (materials.limpieza?.length || 0) +
      (materials.videos?.length || 0)
    );
  }, [materials]);

  const handleOpenCategory = useCallback((catKey: CategoryKey, initialEquipment = 'Todos') => {
    setSearchQuery('');
    setEquipmentFilter(initialEquipment);
    setActiveView(catKey);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleBackHome = useCallback(() => {
    setSearchQuery('');
    setEquipmentFilter('Todos');
    setActiveView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenViewer = useCallback((badgeLabel: string, item: MaterialItem) => {
    setViewerState({ isOpen: true, badgeLabel, item });
  }, []);

  const handleCopyLinkInline = useCallback(() => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(publicUrl).catch(() => {});
    }
    setCopiedInline(true);
    setTimeout(() => setCopiedInline(false), 2000);
  }, [publicUrl]);

  const handleAddMaterial = useCallback(
    (category: CategoryKey, newItem: MaterialItem) => {
      setMaterials((prev) => ({
        ...prev,
        [category]: [newItem, ...(prev[category] || [])],
      }));
      setIsAdminOpen(false);
      handleOpenCategory(category);
    },
    [handleOpenCategory]
  );

  const handleDeleteCustomMaterial = useCallback((category: CategoryKey, id: string) => {
    setMaterials((prev) => ({
      ...prev,
      [category]: (prev[category] || []).filter((item) => item.id !== id),
    }));
  }, []);

  const handleResetCatalog = useCallback(() => {
    setMaterials(DEFAULT_MATERIALS);
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const results: { category: CategoryKey; item: MaterialItem }[] = [];
    (['manuales', 'limpieza', 'videos'] as CategoryKey[]).forEach((catKey) => {
      (materials[catKey] || []).forEach((item) => {
        const haystack = [
          item.title,
          item.desc,
          item.duration || '',
          ...(item.equipment || []),
          ...(item.content || []),
        ]
          .join(' ')
          .toLowerCase();
        if (haystack.includes(q)) {
          results.push({ category: catKey, item });
        }
      });
    });
    return results;
  }, [materials, searchQuery]);

  const isSearching = searchQuery.trim().length > 0;

  const currentCategoryMeta = activeView !== 'home' ? CATEGORIES[activeView] : null;
  const currentCategoryItems = useMemo(() => {
    if (activeView === 'home') return [];
    const list = materials[activeView] || [];
    if (equipmentFilter === 'Todos') return list;
    return list.filter((item) =>
      (item.equipment || []).some(
        (eq) => eq.toLowerCase() === equipmentFilter.toLowerCase()
      )
    );
  }, [activeView, materials, equipmentFilter]);

  const scrollToQrSection = useCallback(() => {
    if (activeView !== 'home' || isSearching) {
      setSearchQuery('');
      setActiveView('home');
      setTimeout(() => {
        qrSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 60);
    } else {
      qrSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [activeView, isSearching]);

  return (
    <div className="min-h-screen bg-white text-[#232C38] flex flex-col pb-20">
      {/* Top App Header */}
      <header className="bg-white border-b border-[#EBEDF0]">
        {/* Brand Bar */}
        <div className="bg-[#0067FF]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={handleBackHome}
              className="text-left focus-visible:outline-white rounded-md py-0.5 shrink-0"
              aria-label="Ir al inicio de EMSA Clic"
            >
              <ResilientImage
                src={STITCH_ASSETS.emsaLogo}
                alt="Electrónica Médica 50 Años"
                className="h-8 w-auto object-contain"
                fallbackKind="logo"
              />
            </button>

            <button
              type="button"
              onClick={() => setIsAdminOpen(true)}
              aria-label="Modo administración de EMSA"
              className="inline-flex items-center justify-center gap-2 min-w-[44px] min-h-[44px] px-3 sm:px-4 rounded-full bg-white text-[#0067FF] font-label text-[13px] font-semibold transition-colors duration-150 hover:bg-[#EBEDF0] shrink-0 whitespace-nowrap"
            >
              <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">Administración</span>
            </button>
          </div>
        </div>

        {/* Greeting & Search Container */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3.5 flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:gap-6">
          <div className="min-w-0">
            <h1 className="font-display text-[17px] sm:text-[19px] leading-tight font-bold text-[#232C38]">
              ¡Hola! Bienvenido a EMSA Clic
            </h1>
            <p className="font-body text-[12px] leading-[16px] font-semibold text-[#232C38]/75 mt-0.5">
              Centro de Capacitación · Consulta libre · {totalCount} materiales
            </p>
          </div>

          <div className="relative w-full md:max-w-md">
            <Search
              className="w-5 h-5 text-[#232C38]/60 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar manual, limpieza o guía..."
              aria-label="Buscar material de capacitación"
              className="w-full min-h-[48px] pl-11 pr-10 rounded-full bg-[#EBEDF0] border border-transparent font-body text-[14px] text-[#232C38] placeholder:text-[#232C38]/65 focus:bg-white focus:border-[#0067FF] focus:outline-none transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Limpiar búsqueda"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-9 h-9 rounded-full text-[#232C38]/70 hover:bg-[#B0B7C4]/30"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 pt-4 pb-8 flex flex-col gap-6">
        {isSearching ? (
          /* Search Results View */
          <section aria-label="Resultados de búsqueda" className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="font-headline text-[20px] leading-[26px] font-bold text-[#232C38]">
                  Resultados
                </h2>
                <p className="font-body text-[13px] text-[#232C38]/75 tabular-nums">
                  {searchResults.length}{' '}
                  {searchResults.length === 1 ? 'material encontrado' : 'materiales encontrados'} para &ldquo;{searchQuery.trim()}&rdquo;
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="inline-flex items-center justify-center min-h-[40px] px-3 rounded-lg font-label text-[13px] font-semibold text-[#0067FF] hover:bg-[#EBEDF0] transition-colors whitespace-nowrap shrink-0"
              >
                Limpiar
              </button>
            </div>

            {searchResults.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {searchResults.map(({ category, item }) => (
                  <MaterialCard
                    key={`${category}-${item.id}`}
                    item={item}
                    categoryKey={category}
                    actionLabel={CATEGORIES[category].actionLabel}
                    onOpen={(selected) =>
                      handleOpenViewer(CATEGORIES[category].badgeLabel, selected)
                    }
                    onDeleteCustom={(id) => handleDeleteCustomMaterial(category, id)}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-[#EBEDF0] rounded-2xl p-6 text-center flex flex-col items-center gap-2">
                <p className="font-body text-[15px] text-[#232C38]">
                  No se encontraron materiales con &ldquo;{searchQuery.trim()}&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="mt-1 inline-flex items-center justify-center min-h-[40px] px-4 rounded-xl bg-[#0067FF] text-white font-label text-[13px] font-semibold"
                >
                  Ver todas las categorías
                </button>
              </div>
            )}
          </section>
        ) : activeView === 'home' ? (
          /* Portada Renovada Home View */
          <div className="flex flex-col gap-6">
            {/* Top Grid on Desktop: Hero + Equipos on left, QR on right; stacked on mobile */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              <div className="lg:col-span-7 flex flex-col gap-5 justify-between">
                {/* Tarjeta Hero Azul Protagonista */}
                <section
                  aria-label="Bienvenida EMSA Clic"
                  className="bg-[#0067FF] text-white rounded-3xl p-4 sm:p-5 flex items-center justify-between gap-3 shadow-sm"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-11 h-11 rounded-2xl bg-white flex items-center justify-center shrink-0">
                      <BookOpen className="w-6 h-6 text-[#0067FF]" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <h2 className="font-headline text-[17px] leading-[22px] font-bold text-white truncate">
                        Biblioteca EMSA Clic
                      </h2>
                      <p className="font-body text-[12px] leading-[16px] font-semibold text-white/95">
                        Consulta rápida sin iniciar sesión
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsQrModalOpen(true)}
                    aria-label="Abrir código QR escaneable"
                    className="w-11 h-11 rounded-full bg-white text-[#0067FF] inline-flex items-center justify-center shrink-0 transition-transform duration-150 hover:bg-[#EBEDF0] active:scale-95"
                  >
                    <QrCode className="w-5 h-5" aria-hidden="true" />
                  </button>
                </section>

                {/* Equipos */}
                <section aria-labelledby="heading-quick" className="flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <h2
                      id="heading-quick"
                      className="font-headline text-[17px] leading-[22px] font-bold text-[#232C38]"
                    >
                      Equipos
                    </h2>
                    <button
                      type="button"
                      onClick={() => handleOpenCategory('manuales')}
                      className="font-label text-[12px] font-semibold text-[#0067FF] hover:underline whitespace-nowrap shrink-0 py-1 px-1"
                    >
                      Ver todos
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleOpenCategory('manuales')}
                    className="w-full bg-[#EBEDF0]/70 border border-[#B0B7C4]/45 rounded-2xl p-4 flex items-center gap-4 text-left transition-colors duration-150 hover:border-[#0067FF] active:scale-[0.99]"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shrink-0 border border-[#B0B7C4]/35">
                      <HeartPulse className="w-6 h-6 text-[#0067FF]" aria-hidden="true" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="block font-title text-[17px] leading-[22px] font-bold text-[#232C38]">
                        Ultrasonido
                      </span>
                      <span className="block font-body text-[12px] leading-[16px] font-semibold text-[#232C38]/75 truncate">
                        Affiniti · EPIQ · 5500 · InnoSight
                      </span>
                    </div>
                    <ChevronRight className="w-6 h-6 text-[#0067FF] shrink-0" aria-hidden="true" />
                  </button>
                </section>
              </div>

              {/* Código QR real y acceso directo */}
              <section
                ref={qrSectionRef}
                id="section-qr"
                aria-label="Código QR de acceso público"
                className="lg:col-span-5 bg-[#EBEDF0] border border-[#B0B7C4]/50 rounded-3xl p-4 sm:p-5 flex items-center gap-4"
              >
                <button
                  type="button"
                  onClick={() => setIsQrModalOpen(true)}
                  aria-label="Ampliar código QR escaneable"
                  className="w-24 h-24 sm:w-28 sm:h-28 bg-white p-1.5 rounded-2xl border border-[#B0B7C4]/45 shrink-0 flex items-center justify-center hover:border-[#0067FF] transition-colors"
                >
                  <QrCodeSvg
                    url={publicUrl}
                    className="w-full h-full"
                    ariaLabel="Código QR de acceso público a EMSA Clic"
                  />
                </button>

                <div className="flex-1 min-w-0 flex flex-col gap-1.5">
                  <h2 className="font-headline text-[17px] leading-[22px] font-bold text-[#232C38]">
                    Escanea el QR
                  </h2>
                  <p className="font-body text-[12px] leading-[17px] font-semibold text-[#232C38]/80 text-pretty">
                    Abre EMSA Clic directo en tu celular sin cuenta.
                  </p>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={handleCopyLinkInline}
                      className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3.5 py-1.5 rounded-xl bg-[#0067FF] text-white font-label text-[12px] font-semibold transition-colors duration-150 hover:bg-[#0057DB] whitespace-nowrap shrink-0"
                    >
                      {copiedInline ? (
                        <>
                          <Check className="w-4 h-4" aria-hidden="true" />
                          <span>Enlace copiado</span>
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
                      onClick={() => setIsQrModalOpen(true)}
                      className="inline-flex items-center justify-center min-h-[40px] px-3 py-1.5 rounded-xl bg-white text-[#232C38] border border-[#B0B7C4]/60 font-label text-[12px] font-semibold hover:bg-white/80 transition-colors whitespace-nowrap shrink-0"
                    >
                      Ver tarjeta QR
                    </button>
                  </div>
                </div>
              </section>
            </div>

            {/* Categorías principales */}
            <section aria-labelledby="heading-categories" className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <h2
                  id="heading-categories"
                  className="font-headline text-[17px] leading-[22px] font-bold text-[#232C38]"
                >
                  Categorías de capacitación
                </h2>
                <span className="font-label text-[12px] font-semibold text-[#0067FF] tabular-nums">
                  3 áreas · {totalCount} materiales
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {(['manuales', 'limpieza', 'videos'] as CategoryKey[]).map((catKey) => {
                  const meta = CATEGORIES[catKey];
                  const count = (materials[catKey] || []).length;
                  return (
                    <button
                      key={catKey}
                      type="button"
                      onClick={() => handleOpenCategory(catKey)}
                      className="bg-white border border-[#B0B7C4]/60 rounded-2xl p-4 flex md:flex-col md:items-start items-center gap-4 text-left shadow-sm transition-all duration-150 hover:border-[#0067FF] active:scale-[0.99]"
                    >
                      <div className="flex items-center justify-between w-auto md:w-full shrink-0">
                        <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center shrink-0 overflow-hidden border border-[#EBEDF0]">
                          <ResilientImage
                            src={meta.iconUrl}
                            alt={`Icono 3D de ${meta.title}`}
                            className="w-full h-full object-cover"
                            fallbackKind={catKey}
                          />
                        </div>
                        <ChevronRight
                          className="hidden md:block w-5 h-5 text-[#0067FF]"
                          aria-hidden="true"
                        />
                      </div>

                      <div className="flex-1 min-w-0 flex flex-col gap-1">
                        <h3 className="font-title text-[17px] leading-[22px] font-bold text-[#232C38]">
                          {meta.title}
                        </h3>
                        <p className="font-body text-[14px] leading-[21px] text-[#232C38]/85 text-pretty">
                          {meta.homeSummary}
                        </p>
                        <span className="font-label text-[12px] font-semibold text-[#0067FF] tabular-nums pt-0.5">
                          {count} {count === 1 ? 'material' : 'materiales'}
                        </span>
                      </div>

                      <ChevronRight
                        className="md:hidden w-6 h-6 text-[#0067FF] shrink-0"
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>
            </section>
          </div>
        ) : (
          /* Category Detail View */
          currentCategoryMeta && (
            <section aria-label={currentCategoryMeta.title} className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handleBackHome}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-[#EBEDF0] text-[#232C38] border border-[#B0B7C4] font-label text-[15px] font-semibold transition-colors duration-150 hover:bg-[#B0B7C4]/30 whitespace-nowrap shrink-0"
                >
                  <ArrowLeft className="w-5 h-5" aria-hidden="true" />
                  <span>Inicio</span>
                </button>

                <span className="font-label text-[13px] font-semibold text-[#0067FF] tabular-nums">
                  {currentCategoryItems.length}{' '}
                  {currentCategoryItems.length === 1 ? 'material' : 'materiales'}
                </span>
              </div>

              {/* Encabezado de categoría */}
              <div className="flex items-center gap-4 bg-[#EBEDF0]/60 p-4 rounded-2xl border border-[#B0B7C4]/45">
                <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center shrink-0 overflow-hidden border border-[#EBEDF0]">
                  <ResilientImage
                    src={currentCategoryMeta.iconUrl}
                    alt={currentCategoryMeta.title}
                    className="w-full h-full object-cover"
                    fallbackKind={currentCategoryMeta.key}
                  />
                </div>
                <div className="min-w-0">
                  <h2 className="font-headline text-[20px] leading-[26px] font-bold text-[#232C38] text-balance">
                    {currentCategoryMeta.title}
                  </h2>
                  <p className="font-body text-[14px] leading-[21px] text-[#232C38]/85 text-pretty">
                    {currentCategoryMeta.subtitle}
                  </p>
                </div>
              </div>

              {/* Equipment Filter Tabs */}
              <div
                role="tablist"
                aria-label="Filtrar por línea de ultrasonido"
                className="flex items-center gap-1.5 p-1 bg-[#EBEDF0] rounded-xl overflow-x-auto"
              >
                {EQUIPMENT_FILTERS.map((eq) => {
                  const isActive = equipmentFilter === eq;
                  return (
                    <button
                      key={eq}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setEquipmentFilter(eq)}
                      className={`px-3.5 py-2 min-h-[40px] rounded-lg font-label text-[13px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-white text-[#0067FF] shadow-sm'
                          : 'text-[#232C38]/75 hover:text-[#232C38]'
                      }`}
                    >
                      {eq}
                    </button>
                  );
                })}
              </div>

              {/* Subsección Elastografía */}
              {currentCategoryMeta.subsectionTitle && (
                <div className="bg-[#EBEDF0] rounded-2xl px-4 py-2.5 border border-[#B0B7C4]/45">
                  <h3 className="font-headline text-[15px] font-bold text-[#0067FF] tracking-wide">
                    {currentCategoryMeta.subsectionTitle}
                  </h3>
                </div>
              )}

              {/* Lista de materiales */}
              {currentCategoryItems.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {currentCategoryItems.map((item) => (
                    <MaterialCard
                      key={item.id}
                      item={item}
                      categoryKey={currentCategoryMeta.key}
                      actionLabel={currentCategoryMeta.actionLabel}
                      onOpen={(selected) =>
                        handleOpenViewer(currentCategoryMeta.badgeLabel, selected)
                      }
                      onDeleteCustom={(id) =>
                        handleDeleteCustomMaterial(currentCategoryMeta.key, id)
                      }
                    />
                  ))}
                </div>
              ) : (
                <div className="bg-[#EBEDF0]/60 rounded-2xl p-6 text-center flex flex-col items-center gap-2 border border-[#B0B7C4]/40">
                  <p className="font-body text-[14px] text-[#232C38]">
                    No hay materiales registrados para la serie {equipmentFilter} en esta categoría.
                  </p>
                  <button
                    type="button"
                    onClick={() => setEquipmentFilter('Todos')}
                    className="inline-flex items-center justify-center min-h-[40px] px-4 rounded-xl bg-[#0067FF] text-white font-label text-[13px] font-semibold"
                  >
                    Mostrar todos
                  </button>
                </div>
              )}
            </section>
          )
        )}
      </main>

      {/* Footer informativo discreto en desktop */}
      <footer className="max-w-5xl w-full mx-auto px-4 sm:px-6 pb-4 text-center">
        <p className="font-body text-[12px] text-[#232C38]/65">
          EMSA Clic — Biblioteca virtual pública de Electrónica Médica (EMSA)
        </p>
      </footer>

      {/* Barra de navegación inferior fija estilo App (56px <= 15% mobile sticky cap) */}
      <nav
        aria-label="Navegación principal"
        className="no-print fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#EBEDF0]"
      >
        <div className="max-w-5xl mx-auto grid grid-cols-5 h-14">
          <button
            type="button"
            onClick={handleBackHome}
            className={`flex flex-col items-center justify-center gap-0.5 border-t-2 transition-colors whitespace-nowrap ${
              activeView === 'home' && !isQrModalOpen
                ? 'text-[#0067FF] border-[#0067FF]'
                : 'text-[#232C38]/70 border-transparent hover:text-[#0067FF]'
            }`}
          >
            <Home className="w-5 h-5" aria-hidden="true" />
            <span className="font-label text-[11px] font-semibold">Inicio</span>
          </button>

          <button
            type="button"
            onClick={() => handleOpenCategory('manuales')}
            className={`flex flex-col items-center justify-center gap-0.5 border-t-2 transition-colors whitespace-nowrap ${
              activeView === 'manuales' && !isQrModalOpen
                ? 'text-[#0067FF] border-[#0067FF]'
                : 'text-[#232C38]/70 border-transparent hover:text-[#0067FF]'
            }`}
          >
            <BookOpen className="w-5 h-5" aria-hidden="true" />
            <span className="font-label text-[11px] font-semibold">Manuales</span>
          </button>

          <button
            type="button"
            onClick={() => handleOpenCategory('limpieza')}
            className={`flex flex-col items-center justify-center gap-0.5 border-t-2 transition-colors whitespace-nowrap ${
              activeView === 'limpieza' && !isQrModalOpen
                ? 'text-[#0067FF] border-[#0067FF]'
                : 'text-[#232C38]/70 border-transparent hover:text-[#0067FF]'
            }`}
          >
            <Sparkles className="w-5 h-5" aria-hidden="true" />
            <span className="font-label text-[11px] font-semibold">Limpieza</span>
          </button>

          <button
            type="button"
            onClick={() => handleOpenCategory('videos')}
            className={`flex flex-col items-center justify-center gap-0.5 border-t-2 transition-colors whitespace-nowrap ${
              activeView === 'videos' && !isQrModalOpen
                ? 'text-[#0067FF] border-[#0067FF]'
                : 'text-[#232C38]/70 border-transparent hover:text-[#0067FF]'
            }`}
          >
            <PlayCircle className="w-5 h-5" aria-hidden="true" />
            <span className="font-label text-[11px] font-semibold">Videos</span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (isQrModalOpen) {
                setIsQrModalOpen(false);
              } else {
                scrollToQrSection();
                setIsQrModalOpen(true);
              }
            }}
            className={`flex flex-col items-center justify-center gap-0.5 border-t-2 transition-colors whitespace-nowrap ${
              isQrModalOpen
                ? 'text-[#0067FF] border-[#0067FF]'
                : 'text-[#232C38]/70 border-transparent hover:text-[#0067FF]'
            }`}
          >
            <QrCode className="w-5 h-5" aria-hidden="true" />
            <span className="font-label text-[11px] font-semibold">QR</span>
          </button>
        </div>
      </nav>

      {/* Modal Visor de Material */}
      <MaterialViewerModal
        isOpen={viewerState.isOpen}
        badgeLabel={viewerState.badgeLabel}
        item={viewerState.item}
        onClose={() => setViewerState({ isOpen: false, badgeLabel: '', item: null })}
      />

      {/* Modal Tarjeta QR Escaneable */}
      <QrCardModal
        isOpen={isQrModalOpen}
        publicUrl={publicUrl}
        onClose={() => setIsQrModalOpen(false)}
      />

      {/* Modal Administración EMSA */}
      <AdminModal
        isOpen={isAdminOpen}
        materials={materials}
        onClose={() => setIsAdminOpen(false)}
        onAddMaterial={handleAddMaterial}
        onDeleteCustomMaterial={handleDeleteCustomMaterial}
        onResetCatalog={handleResetCatalog}
      />
    </div>
  );
}
