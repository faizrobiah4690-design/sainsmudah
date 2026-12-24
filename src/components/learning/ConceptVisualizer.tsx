import { ChevronLeft, ChevronRight, Eye, Lightbulb, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { DiagramNode, VisualDiagramSpec } from '../../types/science';
import { ReadAloudButton } from './ReadAloudButton';

interface ConceptVisualizerProps {
  diagram: VisualDiagramSpec;
  dlpMode: boolean;
}

function getAccentVar(accent?: DiagramNode['accent']): {
  stroke: string;
  soft: string;
} {
  switch (accent) {
    case 'f1':
      return { stroke: 'var(--theme-f1)', soft: 'var(--theme-f1-soft)' };
    case 'f2':
      return { stroke: 'var(--theme-f2)', soft: 'var(--theme-f2-soft)' };
    case 'f3':
      return { stroke: 'var(--theme-f3)', soft: 'var(--theme-f3-soft)' };
    case 'gold':
      return { stroke: 'var(--accent-gold)', soft: 'var(--accent-gold-soft)' };
    case 'danger':
      return { stroke: 'var(--danger)', soft: 'var(--danger-soft)' };
    case 'primary':
    default:
      return { stroke: 'var(--accent-primary)', soft: 'var(--accent-primary-soft)' };
  }
}

function truncateLabel(text: string, maxLen: number): string {
  if (text.length <= maxLen) return text;
  return `${text.slice(0, maxLen - 1).trimEnd()}...`;
}

function wrapSvgLabel(text: string, maxCharsPerLine: number, maxLines = 2): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxCharsPerLine) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      if (lines.length === maxLines - 1) {
        current = word.length > maxCharsPerLine ? `${word.slice(0, maxCharsPerLine - 1)}...` : word;
      } else {
        current = word;
      }
    }
    if (lines.length >= maxLines) break;
  }
  if (current && lines.length < maxLines) {
    lines.push(
      current.length > maxCharsPerLine + 2
        ? `${current.slice(0, maxCharsPerLine - 1)}...`
        : current,
    );
  }
  return lines.length > 0 ? lines : [truncateLabel(text, maxCharsPerLine)];
}

export function ConceptVisualizer({ diagram, dlpMode }: ConceptVisualizerProps) {
  const nodes = diagram.nodes ?? [];
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [visitedIndices, setVisitedIndices] = useState<Set<number>>(() => new Set([0]));

  useEffect(() => {
    setSelectedIndex(0);
    setVisitedIndices(new Set([0]));
  }, [diagram.title]);

  if (nodes.length === 0) {
    return null;
  }

  const activeIndex = Math.min(selectedIndex, nodes.length - 1);
  const activeNode = nodes[activeIndex];
  const activeColors = getAccentVar(activeNode.accent);

  const selectNode = (idx: number) => {
    const safeIdx = ((idx % nodes.length) + nodes.length) % nodes.length;
    setSelectedIndex(safeIdx);
    setVisitedIndices((prev) => {
      if (prev.has(safeIdx)) return prev;
      const next = new Set(prev);
      next.add(safeIdx);
      return next;
    });
  };

  const handlePrev = () => {
    selectNode(selectedIndex - 1);
  };

  const handleNext = () => {
    selectNode(selectedIndex + 1);
  };

  const renderInteractiveSvg = () => {
    const count = nodes.length;

    if (diagram.type === 'cycle') {
      const cx = 300;
      const cy = 175;
      const rx = 185;
      const ry = 108;

      const coords = nodes.map((_, i) => {
        const angle = -Math.PI / 2 + (2 * Math.PI * i) / count;
        return {
          x: cx + rx * Math.cos(angle),
          y: cy + ry * Math.sin(angle),
        };
      });

      return (
        <svg
          viewBox="0 0 600 350"
          className="h-auto w-full select-none"
          role="img"
          aria-label={diagram.title}
        >
          <defs>
            <marker
              id="cycle-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--border-strong)" />
            </marker>
          </defs>

          <ellipse
            cx={cx}
            cy={cy}
            rx={rx}
            ry={ry}
            fill="none"
            stroke="var(--border-subtle)"
            strokeWidth="2"
            strokeDasharray="6 6"
          />

          <text
            x={cx}
            y={cy - 4}
            textAnchor="middle"
            fill="var(--ink-muted)"
            fontSize="12"
            fontWeight="700"
          >
            KITARAN KONSEP
          </text>
          <text
            x={cx}
            y={cy + 14}
            textAnchor="middle"
            fill="var(--ink-secondary)"
            fontSize="11"
          >
            Klik mana-mana nod
          </text>

          {coords.map((pt, i) => {
            const next = coords[(i + 1) % count];
            const mx = (pt.x + next.x) / 2;
            const my = (pt.y + next.y) / 2;
            const dx = next.x - pt.x;
            const dy = next.y - pt.y;
            const len = Math.hypot(dx, dy) || 1;
            const x1 = pt.x + (dx / len) * 56;
            const y1 = pt.y + (dy / len) * 28;
            const x2 = next.x - (dx / len) * 56;
            const y2 = next.y - (dy / len) * 28;

            return (
              <line
                key={`edge-${i}`}
                x1={len > 110 ? x1 : mx}
                y1={len > 110 ? y1 : my}
                x2={len > 110 ? x2 : next.x}
                y2={len > 110 ? y2 : next.y}
                stroke="var(--border-strong)"
                strokeWidth="2"
                markerEnd="url(#cycle-arrow)"
              />
            );
          })}

          {nodes.map((node, i) => {
            const { x, y } = coords[i];
            const isSelected = i === activeIndex;
            const colors = getAccentVar(node.accent);
            const labelLines = wrapSvgLabel(node.label, 17, 2);
            return (
              <g
                key={node.id}
                onClick={() => selectNode(i)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    selectNode(i);
                  }
                }}
                aria-label={`${node.label}: ${node.role}`}
              >
                <rect
                  x={x - 78}
                  y={y - 30}
                  width="156"
                  height="60"
                  rx="16"
                  fill={isSelected ? colors.soft : 'var(--bg-surface)'}
                  stroke={isSelected ? colors.stroke : 'var(--border-strong)'}
                  strokeWidth={isSelected ? '2.5' : '1.5'}
                />
                <circle
                  cx={x - 62}
                  cy={y - 16}
                  r="9"
                  fill={isSelected ? colors.stroke : 'var(--bg-muted)'}
                />
                <text
                  x={x - 62}
                  y={y - 12.5}
                  textAnchor="middle"
                  fill={isSelected ? 'var(--ink-on-accent)' : 'var(--ink-primary)'}
                  fontSize="9.5"
                  fontWeight="800"
                >
                  {i + 1}
                </text>
                <text
                  x={x + 6}
                  y={labelLines.length > 1 ? y - 9 : y - 2}
                  textAnchor="middle"
                  fill={isSelected ? colors.stroke : 'var(--ink-primary)'}
                  fontSize="11.5"
                  fontWeight="800"
                >
                  {labelLines.map((line, li) => (
                    <tspan key={li} x={x + 6} dy={li === 0 ? 0 : 13}>
                      {line}
                    </tspan>
                  ))}
                </text>
                <text
                  x={x}
                  y={y + 21}
                  textAnchor="middle"
                  fill="var(--ink-muted)"
                  fontSize="9.5"
                >
                  {truncateLabel(dlpMode ? node.labelEn : node.role, 24)}
                </text>
              </g>
            );
          })}
        </svg>
      );
    }

    if (diagram.type === 'layers') {
      const layerHeight = 46;
      const gap = 10;
      const totalHeight = Math.max(220, count * (layerHeight + gap) + 32);

      return (
        <svg
          viewBox={`0 0 600 ${totalHeight}`}
          className="h-auto w-full select-none"
          role="img"
          aria-label={diagram.title}
        >
          {nodes.map((node, i) => {
            const y = 16 + i * (layerHeight + gap);
            const inset = Math.min(i * 12, 48);
            const isSelected = i === activeIndex;
            const colors = getAccentVar(node.accent);
            return (
              <g
                key={node.id}
                onClick={() => setSelectedIndex(i)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedIndex(i);
                  }
                }}
              >
                <rect
                  x={32 + inset}
                  y={y}
                  width={536 - inset * 2}
                  height={layerHeight}
                  rx="12"
                  fill={isSelected ? colors.soft : 'var(--bg-surface)'}
                  stroke={isSelected ? colors.stroke : 'var(--border-strong)'}
                  strokeWidth={isSelected ? '2.5' : '1.5'}
                />
                <text
                  x={52 + inset}
                  y={y + 20}
                  fill={isSelected ? colors.stroke : 'var(--ink-primary)'}
                  fontSize="13"
                  fontWeight="700"
                >
                  {i + 1}. {truncateLabel(node.label, 34)}
                </text>
                <text
                  x={52 + inset}
                  y={y + 36}
                  fill="var(--ink-muted)"
                  fontSize="11"
                >
                  {truncateLabel(dlpMode ? node.labelEn : node.role, 46)}
                </text>
              </g>
            );
          })}
        </svg>
      );
    }

    if (diagram.type === 'scale') {
      const startX = 56;
      const endX = 544;
      const span = endX - startX;
      const lineY = 120;

      return (
        <svg
          viewBox="0 0 600 220"
          className="h-auto w-full select-none"
          role="img"
          aria-label={diagram.title}
        >
          <line
            x1={startX}
            y1={lineY}
            x2={endX}
            y2={lineY}
            stroke="var(--border-strong)"
            strokeWidth="4"
            strokeLinecap="round"
          />
          {nodes.map((node, i) => {
            const ratio = count > 1 ? i / (count - 1) : 0.5;
            const x = startX + ratio * span;
            const isTop = i % 2 === 0;
            const boxY = isTop ? 24 : 152;
            const isSelected = i === activeIndex;
            const colors = getAccentVar(node.accent);
            return (
              <g
                key={node.id}
                onClick={() => setSelectedIndex(i)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedIndex(i);
                  }
                }}
              >
                <line
                  x1={x}
                  y1={lineY}
                  x2={x}
                  y2={isTop ? boxY + 46 : boxY}
                  stroke={isSelected ? colors.stroke : 'var(--border-strong)'}
                  strokeWidth="2"
                />
                <circle
                  cx={x}
                  cy={lineY}
                  r={isSelected ? '9' : '6.5'}
                  fill={isSelected ? colors.stroke : 'var(--bg-surface)'}
                  stroke={colors.stroke}
                  strokeWidth="2.5"
                />
                <rect
                  x={Math.max(8, Math.min(472, x - 64))}
                  y={boxY}
                  width="128"
                  height="46"
                  rx="10"
                  fill={isSelected ? colors.soft : 'var(--bg-surface)'}
                  stroke={isSelected ? colors.stroke : 'var(--border-strong)'}
                  strokeWidth={isSelected ? '2.5' : '1.5'}
                />
                <text
                  x={Math.max(72, Math.min(536, x))}
                  y={boxY + 20}
                  textAnchor="middle"
                  fill={isSelected ? colors.stroke : 'var(--ink-primary)'}
                  fontSize="11.5"
                  fontWeight="700"
                >
                  {truncateLabel(node.label, 17)}
                </text>
                <text
                  x={Math.max(72, Math.min(536, x))}
                  y={boxY + 36}
                  textAnchor="middle"
                  fill="var(--ink-muted)"
                  fontSize="10"
                >
                  {truncateLabel(dlpMode ? node.labelEn : node.role, 20)}
                </text>
              </g>
            );
          })}
        </svg>
      );
    }

    if (diagram.type === 'flow') {
      const cols = Math.min(count, 3);
      const rows = Math.ceil(count / cols);
      const cellW = 180;
      const cellH = 82;
      const gapX = 18;
      const gapY = 26;
      const totalW = 600;
      const totalH = Math.max(180, rows * (cellH + gapY) + 24);
      const startX = (totalW - (cols * cellW + (cols - 1) * gapX)) / 2;

      return (
        <svg
          viewBox={`0 0 ${totalW} ${totalH}`}
          className="h-auto w-full select-none"
          role="img"
          aria-label={diagram.title}
        >
          <defs>
            <marker
              id="flow-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--border-strong)" />
            </marker>
          </defs>
          {nodes.map((node, i) => {
            const col = i % cols;
            const row = Math.floor(i / cols);
            const x = startX + col * (cellW + gapX);
            const y = 18 + row * (cellH + gapY);
            const isSelected = i === activeIndex;
            const colors = getAccentVar(node.accent);

            const hasNextSameRow = i < count - 1 && col < cols - 1;
            const hasNextRow = i < count - 1 && col === cols - 1;

            return (
              <g key={node.id}>
                {hasNextSameRow && (
                  <line
                    x1={x + cellW + 2}
                    y1={y + cellH / 2}
                    x2={x + cellW + gapX - 2}
                    y2={y + cellH / 2}
                    stroke="var(--border-strong)"
                    strokeWidth="2"
                    markerEnd="url(#flow-arrow)"
                  />
                )}
                {hasNextRow && (
                  <line
                    x1={x + cellW / 2}
                    y1={y + cellH + 2}
                    x2={startX + cellW / 2}
                    y2={y + cellH + gapY - 2}
                    stroke="var(--border-strong)"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                    markerEnd="url(#flow-arrow)"
                  />
                )}
                <g
                  onClick={() => setSelectedIndex(i)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedIndex(i);
                    }
                  }}
                >
                  <rect
                    x={x}
                    y={y}
                    width={cellW}
                    height={cellH}
                    rx="12"
                    fill={isSelected ? colors.soft : 'var(--bg-surface)'}
                    stroke={isSelected ? colors.stroke : 'var(--border-strong)'}
                    strokeWidth={isSelected ? '2.5' : '1.5'}
                  />
                  <text
                    x={x + 14}
                    y={y + 24}
                    fill={colors.stroke}
                    fontSize="11"
                    fontWeight="800"
                  >
                    LANGKAH {i + 1}
                  </text>
                  <text
                    x={x + 14}
                    y={y + 46}
                    fill="var(--ink-primary)"
                    fontSize="12.5"
                    fontWeight="700"
                  >
                    {truncateLabel(node.label, 20)}
                  </text>
                  <text
                    x={x + 14}
                    y={y + 66}
                    fill="var(--ink-muted)"
                    fontSize="10.5"
                  >
                    {truncateLabel(dlpMode ? node.labelEn : node.role, 21)}
                  </text>
                </g>
              </g>
            );
          })}
        </svg>
      );
    }

    // Default radial / parts / classify / compare grid SVG
    const cols = count <= 2 ? count : Math.min(3, Math.ceil(count / 2));
    const rows = Math.ceil(count / cols);
    const cellW = Math.floor((540 - (cols - 1) * 14) / cols);
    const cellH = 84;
    const gapX = 14;
    const gapY = 16;
    const headerOffset = diagram.type === 'classify' || diagram.type === 'parts' ? 62 : 16;
    const totalH = headerOffset + rows * (cellH + gapY) + 12;
    const maxRoleChars = Math.max(14, Math.floor((cellW - 28) / 7));
    const maxLabelChars = Math.max(14, Math.floor((cellW - 28) / 8));

    return (
      <svg
        viewBox={`0 0 600 ${totalH}`}
        className="h-auto w-full select-none"
        role="img"
        aria-label={diagram.title}
      >
        {(diagram.type === 'classify' || diagram.type === 'parts') && (
          <>
            <rect
              x="170"
              y="10"
              width="260"
              height="36"
              rx="18"
              fill="var(--accent-primary-soft)"
              stroke="var(--accent-primary)"
              strokeWidth="1.5"
            />
            <text
              x="300"
              y="33"
              textAnchor="middle"
              fill="var(--accent-primary)"
              fontSize="12"
              fontWeight="700"
            >
              {truncateLabel(dlpMode ? diagram.titleEn : diagram.title, 32)}
            </text>
          </>
        )}

        {nodes.map((node, i) => {
          const col = i % cols;
          const row = Math.floor(i / cols);
          const x = 30 + col * (cellW + gapX);
          const y = headerOffset + row * (cellH + gapY);
          const isSelected = i === activeIndex;
          const colors = getAccentVar(node.accent);

          return (
            <g
              key={node.id}
              onClick={() => setSelectedIndex(i)}
              className="cursor-pointer"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedIndex(i);
                }
              }}
            >
              {(diagram.type === 'classify' || diagram.type === 'parts') && row === 0 && (
                <line
                  x1="300"
                  y1="46"
                  x2={x + cellW / 2}
                  y2={y}
                  stroke="var(--border-strong)"
                  strokeWidth="1.5"
                />
              )}
              <rect
                x={x}
                y={y}
                width={cellW}
                height={cellH}
                rx="12"
                fill={isSelected ? colors.soft : 'var(--bg-surface)'}
                stroke={isSelected ? colors.stroke : 'var(--border-strong)'}
                strokeWidth={isSelected ? '2.5' : '1.5'}
              />
              <text
                x={x + 14}
                y={y + 24}
                fill={colors.stroke}
                fontSize="10"
                fontWeight="800"
              >
                {truncateLabel(node.role.toUpperCase(), maxRoleChars)}
              </text>
              <text
                x={x + 14}
                y={y + 46}
                fill="var(--ink-primary)"
                fontSize="12.5"
                fontWeight="700"
              >
                {truncateLabel(node.label, maxLabelChars)}
              </text>
              {dlpMode && (
                <text
                  x={x + 14}
                  y={y + 66}
                  fill="var(--ink-muted)"
                  fontSize="10.5"
                >
                  {truncateLabel(node.labelEn, maxLabelChars + 2)}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    );
  };

  return (
    <section
      className="rounded-2xl border p-4 sm:p-6"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-subtle)',
        boxShadow: 'var(--shadow-sm)',
      }}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div
            className="flex flex-wrap items-center gap-2 text-xs font-bold tracking-wide uppercase"
            style={{ color: 'var(--accent-primary)' }}
          >
            <Eye className="h-4 w-4" aria-hidden="true" />
            <span>Rajah Konsep Interaktif</span>
            <span
              className="tabular-nums rounded-full px-2 py-0.5 text-[10px] font-extrabold normal-case"
              style={{
                backgroundColor:
                  visitedIndices.size === nodes.length ? 'var(--success-soft)' : 'var(--bg-mint)',
                color:
                  visitedIndices.size === nodes.length ? 'var(--success)' : 'var(--accent-primary)',
              }}
            >
              Teroka {visitedIndices.size}/{nodes.length}
            </span>
          </div>
          <h2 className="mt-1 text-lg font-extrabold sm:text-xl" style={{ color: 'var(--ink-primary)' }}>
            {diagram.title}
          </h2>
          {dlpMode && (
            <p className="text-sm font-medium" style={{ color: 'var(--ink-muted)' }}>
              {diagram.titleEn}
            </p>
          )}
          <p className="mt-1 text-sm" style={{ color: 'var(--ink-secondary)' }}>
            {diagram.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Nod sebelum"
            className="flex h-8 w-8 items-center justify-center rounded-lg border transition-colors"
            style={{
              backgroundColor: 'var(--bg-muted)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--ink-primary)',
            }}
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <span className="tabular-nums px-2 text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
            {activeIndex + 1} / {nodes.length}
          </span>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Nod seterusnya"
            className="flex h-8 w-8 items-center justify-center rounded-lg border transition-colors"
            style={{
              backgroundColor: 'var(--bg-muted)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--ink-primary)',
            }}
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        className="mt-4 rounded-xl border p-2 sm:p-4"
        style={{
          backgroundColor: 'var(--bg-canvas)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        {renderInteractiveSvg()}
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {nodes.map((node, i) => {
          const isSelected = i === activeIndex;
          const colors = getAccentVar(node.accent);
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => selectNode(i)}
              className="rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer"
              style={{
                backgroundColor: isSelected
                  ? colors.soft
                  : visitedIndices.has(i)
                    ? 'var(--bg-mint)'
                    : 'var(--bg-surface)',
                borderColor: isSelected ? colors.stroke : 'var(--border-subtle)',
                color: isSelected ? colors.stroke : 'var(--ink-secondary)',
              }}
            >
              {i + 1}. {node.label}
            </button>
          );
        })}
      </div>

      <div
        className="mt-4 rounded-xl border-l-4 p-4"
        style={{
          backgroundColor: activeColors.soft,
          borderColor: activeColors.stroke,
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-baseline gap-2">
            <h3 className="text-base font-extrabold" style={{ color: 'var(--ink-primary)' }}>
              {activeIndex + 1}. {activeNode.label}
              {dlpMode && (
                <span className="ml-2 text-sm font-semibold" style={{ color: 'var(--ink-secondary)' }}>
                  ({activeNode.labelEn})
                </span>
              )}
            </h3>
            <span
              className="rounded-full px-2.5 py-0.5 text-xs font-bold leading-snug"
              style={{
                backgroundColor: 'var(--bg-surface)',
                color: activeColors.stroke,
              }}
            >
              {activeNode.role}
            </span>
          </div>
          <ReadAloudButton
            text={`${activeNode.label}. ${activeNode.role}. ${activeNode.detail}${activeNode.example ? `. Contoh harian: ${activeNode.example}` : ''}`}
            label="Dengar Nod"
            compact
          />
        </div>

        <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--ink-primary)' }}>
          {activeNode.detail}
        </p>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <span
            className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-extrabold"
            style={{
              backgroundColor: 'var(--bg-surface)',
              color: activeColors.stroke,
            }}
          >
            <Sparkles className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span>Kunci Ingatan UASA: {activeNode.role}</span>
          </span>
          {nodes.length > 1 && (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex min-h-[34px] items-center gap-1 rounded-full px-3 py-1 text-xs font-extrabold cursor-pointer transition-colors"
              style={{
                backgroundColor: activeColors.stroke,
                color: 'var(--ink-on-accent)',
              }}
            >
              <span>Nod Seterusnya</span>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        {activeNode.example && (
          <div
            className="mt-3 flex items-start gap-2 rounded-lg p-2.5 text-xs sm:text-sm"
            style={{
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--ink-secondary)',
            }}
          >
            <Lightbulb
              className="mt-0.5 h-4 w-4 shrink-0"
              style={{ color: 'var(--accent-gold)' }}
              aria-hidden="true"
            />
            <div>
              <strong style={{ color: 'var(--ink-primary)' }}>Contoh harian: </strong>
              {activeNode.example}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
