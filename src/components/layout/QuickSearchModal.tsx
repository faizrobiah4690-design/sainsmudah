import {
  ArrowUpRight,
  BookOpen,
  Compass,
  FlaskConical,
  Gamepad2,
  Search,
  X,
} from 'lucide-react';
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react';
import { useNavigate } from 'react-router-dom';
import { allChapters } from '../../data';
import { GAMES_SUMMARY } from '../../games/data/gamesSummary';
import {
  buildSearchIndex,
  searchAppContent,
  type QuickSearchCategory,
  type QuickSearchItem,
} from '../../lib/studyGuide';
import { LAB_METADATA } from '../labs/labMetadata';

interface QuickSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type CategoryFilter = 'all' | QuickSearchCategory;

const CATEGORY_TABS: Array<{ id: CategoryFilter; label: string }> = [
  { id: 'all', label: 'Semua' },
  { id: 'bab', label: 'Bab' },
  { id: 'makmal', label: 'Makmal' },
  { id: 'permainan', label: 'Permainan' },
  { id: 'halaman', label: 'Halaman' },
];

const CATEGORY_META: Record<
  QuickSearchCategory,
  { label: string; icon: typeof BookOpen; bgVar: string; colorVar: string }
> = {
  bab: {
    label: 'Bab',
    icon: BookOpen,
    bgVar: 'var(--theme-f1-soft)',
    colorVar: 'var(--theme-f1)',
  },
  makmal: {
    label: 'Makmal',
    icon: FlaskConical,
    bgVar: 'var(--theme-f2-soft)',
    colorVar: 'var(--theme-f2)',
  },
  permainan: {
    label: 'Permainan',
    icon: Gamepad2,
    bgVar: 'var(--theme-f3-soft)',
    colorVar: 'var(--theme-f3)',
  },
  halaman: {
    label: 'Halaman',
    icon: Compass,
    bgVar: 'var(--accent-primary-soft)',
    colorVar: 'var(--accent-primary)',
  },
};

export function QuickSearchModal({ isOpen, onClose }: QuickSearchModalProps) {
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [activeIndex, setActiveIndex] = useState(0);

  const searchIndex = useMemo(() => {
    const labs = Object.values(LAB_METADATA).map((lab) => ({
      id: lab.id,
      title: lab.title,
      subtitle: lab.description,
      form: lab.form,
    }));
    return buildSearchIndex(allChapters, labs, [...GAMES_SUMMARY]);
  }, []);

  const filteredIndex = useMemo(() => {
    if (category === 'all') return searchIndex;
    return searchIndex.filter((item) => item.category === category);
  }, [category, searchIndex]);

  const results = useMemo(
    () => searchAppContent(query, filteredIndex, 14),
    [query, filteredIndex],
  );

  useEffect(() => {
    if (!isOpen) return;

    setActiveIndex(0);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusFrame = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });

    const handleGlobalKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);

    return () => {
      window.cancelAnimationFrame(focusFrame);
      window.removeEventListener('keydown', handleGlobalKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, category]);

  useEffect(() => {
    if (!isOpen || results.length === 0) return;
    const node = itemRefs.current[activeIndex];
    if (node) {
      node.scrollIntoView({ block: 'nearest' });
    }
  }, [activeIndex, isOpen, results.length]);

  if (!isOpen) return null;

  const handleSelectItem = (item: QuickSearchItem) => {
    onClose();
    navigate(item.to);
  };

  const handleClearSearch = () => {
    setQuery('');
    setCategory('all');
    setActiveIndex(0);
    inputRef.current?.focus();
  };

  const handleInputKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (results.length > 0) {
        setActiveIndex((prev) => (prev + 1) % results.length);
      }
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (results.length > 0) {
        setActiveIndex((prev) => (prev - 1 + results.length) % results.length);
      }
    } else if (event.key === 'Enter') {
      const target = results[activeIndex];
      if (target) {
        event.preventDefault();
        handleSelectItem(target);
      }
    }
  };

  const activeOptionId = results[activeIndex]
    ? `quick-search-option-${results[activeIndex].id}`
    : undefined;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 px-3 pt-14 pb-6 backdrop-blur-[2px] sm:px-6 sm:pt-20"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Carian pantas SainsMudah"
        className="flex max-h-[82vh] w-full max-w-2xl min-w-0 flex-col overflow-hidden rounded-2xl border"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
          boxShadow: 'var(--shadow-md)',
        }}
      >
        <div
          className="flex items-center gap-2 border-b px-3.5 py-2.5 sm:px-4"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <Search
            className="h-5 w-5 shrink-0"
            style={{ color: 'var(--ink-muted)' }}
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder="Cari bab, makmal maya, permainan atau halaman..."
            aria-label="Kata kunci carian pantas"
            aria-controls="quick-search-results"
            aria-activedescendant={activeOptionId}
            autoComplete="off"
            spellCheck={false}
            className="min-h-[44px] w-full min-w-0 bg-transparent text-sm font-medium outline-none sm:text-base"
            style={{ color: 'var(--ink-primary)' }}
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                inputRef.current?.focus();
              }}
              className="flex min-h-[44px] shrink-0 items-center justify-center rounded-xl px-2.5 text-xs font-bold transition-colors"
              style={{
                color: 'var(--ink-secondary)',
                backgroundColor: 'var(--bg-muted)',
              }}
            >
              Padam
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup carian pantas"
            className="flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-xl border transition-colors"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--ink-primary)',
            }}
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div
          role="tablist"
          aria-label="Tapis kategori carian"
          className="flex items-center gap-1.5 overflow-x-auto border-b px-3.5 py-2 sm:px-4"
          style={{
            borderColor: 'var(--border-subtle)',
            backgroundColor: 'var(--bg-muted)',
          }}
        >
          {CATEGORY_TABS.map((tab) => {
            const isSelected = category === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setCategory(tab.id)}
                className="min-h-[36px] shrink-0 whitespace-nowrap rounded-full border px-3 py-1 text-xs font-bold transition-colors"
                style={{
                  backgroundColor: isSelected
                    ? 'var(--accent-primary)'
                    : 'var(--bg-surface)',
                  borderColor: isSelected
                    ? 'var(--accent-primary)'
                    : 'var(--border-subtle)',
                  color: isSelected
                    ? 'var(--ink-on-accent)'
                    : 'var(--ink-secondary)',
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div
          id="quick-search-results"
          role="listbox"
          aria-label="Hasil carian"
          className="min-h-0 flex-1 overflow-y-auto p-2 sm:p-2.5"
        >
          {results.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-4 py-10 text-center">
              <p
                className="text-sm font-bold sm:text-base"
                style={{ color: 'var(--ink-primary)' }}
              >
                Tiada hasil ditemui untuk &ldquo;{query.trim()}&rdquo;
              </p>
              <p
                className="mt-1 max-w-sm text-xs sm:text-sm"
                style={{ color: 'var(--ink-muted)' }}
              >
                Cuba guna kata kunci ringkas seperti ketumpatan, sel, pH, UASA atau T2.
              </p>
              <button
                type="button"
                onClick={handleClearSearch}
                className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-xl px-4 text-sm font-bold transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: 'var(--accent-primary)',
                  color: 'var(--ink-on-accent)',
                }}
              >
                Kosongkan Carian
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-1">
              {!query.trim() && (
                <p
                  className="px-2.5 pt-1 pb-1.5 text-xs font-bold"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  {category === 'all' ? 'Cadangan Pantas' : `Senarai ${CATEGORY_META[category].label}`}
                </p>
              )}
              {results.map((item, idx) => {
                const meta = CATEGORY_META[item.category];
                const Icon = meta.icon;
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    id={`quick-search-option-${item.id}`}
                    ref={(el) => {
                      itemRefs.current[idx] = el;
                    }}
                    type="button"
                    role="option"
                    aria-selected={isActive}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => handleSelectItem(item)}
                    className="flex min-h-[52px] w-full min-w-0 items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors"
                    style={{
                      backgroundColor: isActive
                        ? 'var(--accent-primary-soft)'
                        : 'transparent',
                    }}
                  >
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
                      style={{
                        backgroundColor: meta.bgVar,
                        color: meta.colorVar,
                      }}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2">
                        <span
                          className="truncate text-sm font-bold"
                          style={{ color: 'var(--ink-primary)' }}
                        >
                          {item.title}
                        </span>
                        <span
                          className="shrink-0 rounded-md px-1.5 py-0.5 text-[11px] font-bold"
                          style={{
                            backgroundColor: 'var(--bg-muted)',
                            color: 'var(--ink-secondary)',
                          }}
                        >
                          {meta.label}
                        </span>
                      </span>
                      <span
                        className="mt-0.5 block truncate text-xs"
                        style={{ color: 'var(--ink-muted)' }}
                      >
                        {item.subtitle}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 transition-opacity"
                      style={{
                        color: isActive ? 'var(--accent-primary)' : 'var(--ink-muted)',
                        opacity: isActive ? 1 : 0.45,
                      }}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div
          className="hidden items-center justify-between border-t px-4 py-2 text-xs sm:flex"
          style={{
            borderColor: 'var(--border-subtle)',
            backgroundColor: 'var(--bg-muted)',
            color: 'var(--ink-muted)',
          }}
        >
          <span className="flex items-center gap-3">
            <span>
              <kbd className="font-sans font-bold">↑↓</kbd> pilih
            </span>
            <span>
              <kbd className="font-sans font-bold">Enter</kbd> buka
            </span>
            <span>
              <kbd className="font-sans font-bold">Esc</kbd> tutup
            </span>
          </span>
          <span className="tabular-nums">{results.length} hasil dipaparkan</span>
        </div>
      </div>
    </div>
  );
}
