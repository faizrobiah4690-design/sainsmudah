import { useState } from 'react';
import { Award, CheckCircle2, Microscope, Search, XCircle } from 'lucide-react';
import { LabFrame } from './LabFrame';

interface CellExplorerLabProps {
  dlpMode?: boolean;
  onComplete?: () => void;
}

type CellType = 'animal' | 'plant';

interface OrganelleInfo {
  id: string;
  name: string;
  nameEn: string;
  analogy: string;
  functionText: string;
  presence: 'both' | 'plant';
}

const ORGANELLES: OrganelleInfo[] = [
  {
    id: 'nukleus',
    name: 'Nukleus',
    nameEn: 'Nucleus',
    analogy: 'Pejabat Pengurus Besar (CEO Kilang)',
    functionText: 'Mengawal semua aktiviti sel serta mengandungi bahan genetik (DNA).',
    presence: 'both',
  },
  {
    id: 'sitoplasma',
    name: 'Sitoplasma',
    nameEn: 'Cytoplasm',
    analogy: 'Lantai Kilang Tempat Mesin Beroperasi',
    functionText: 'Medium berbentuk jeli tempat tindak balas kimia sel berlaku.',
    presence: 'both',
  },
  {
    id: 'membran',
    name: 'Membran Sel',
    nameEn: 'Cell Membrane',
    analogy: 'Pengawal Keselamatan di Pintu Pagar',
    functionText: 'Mengawal pergerakan bahan masuk dan keluar dari sel (separa telap).',
    presence: 'both',
  },
  {
    id: 'mitokondria',
    name: 'Mitokondria',
    nameEn: 'Mitochondria',
    analogy: 'Stesen Janakuasa Elektrik',
    functionText: 'Menjana tenaga melalui proses respirasi sel untuk kegunaan sel.',
    presence: 'both',
  },
  {
    id: 'vakuol',
    name: 'Vakuol',
    nameEn: 'Vacuole',
    analogy: 'Tangki Simpanan Air & Bekalan',
    functionText: 'Menyimpan sap sel (air, garam mineral, gula) serta memberi kesegahan kepada sel tumbuhan.',
    presence: 'plant',
  },
  {
    id: 'dinding',
    name: 'Dinding Sel',
    nameEn: 'Cell Wall',
    analogy: 'Tembok Konkrit Pelindung Bangunan',
    functionText: 'Memberi bentuk tetap, sokongan mekanikal dan perlindungan kepada sel tumbuhan.',
    presence: 'plant',
  },
  {
    id: 'kloroplas',
    name: 'Kloroplas',
    nameEn: 'Chloroplast',
    analogy: 'Panel Suria Penjana Makanan',
    functionText: 'Mengandungi klorofil untuk menyerap cahaya matahari bagi menjalankan fotosintesis.',
    presence: 'plant',
  },
];

interface ChallengeQuestion {
  prompt: string;
  targetId: string;
  requiredCell: CellType | 'any';
  hint: string;
}

const CHALLENGE_QUESTIONS: ChallengeQuestion[] = [
  {
    prompt: '1. Klik pada organel yang berfungsi sebagai pusat kawalan semua aktiviti sel.',
    targetId: 'nukleus',
    requiredCell: 'any',
    hint: 'Ia seperti Pejabat Pengurus Besar di tengah sel.',
  },
  {
    prompt: '2. Tukar ke Sel Tumbuhan jika perlu, lalu klik pada organel yang menyerap cahaya matahari untuk fotosintesis.',
    targetId: 'kloroplas',
    requiredCell: 'plant',
    hint: 'Organel berwarna hijau yang hanya wujud dalam sel tumbuhan.',
  },
  {
    prompt: '3. Klik pada organel yang menjana tenaga melalui respirasi sel.',
    targetId: 'mitokondria',
    requiredCell: 'any',
    hint: 'Analogi: stesen janakuasa elektrik berbentuk kapsul.',
  },
];

export function CellExplorerLab({ dlpMode = false, onComplete }: CellExplorerLabProps) {
  const [cellType, setCellType] = useState<CellType>('plant');
  const [selectedId, setSelectedId] = useState<string>('nukleus');
  const [challengeIdx, setChallengeIdx] = useState<number>(0);
  const [challengeScore, setChallengeScore] = useState<number>(0);
  const [solvedSteps, setSolvedSteps] = useState<boolean[]>([false, false, false]);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const visibleOrganelles = ORGANELLES.filter(
    (o) => cellType === 'plant' || o.presence === 'both'
  );

  const selectedOrganelle =
    ORGANELLES.find((o) => o.id === selectedId) ?? ORGANELLES[0];

  const currentQuestion = CHALLENGE_QUESTIONS[challengeIdx];
  const allSolved = solvedSteps.every(Boolean);

  const handleCellSwitch = (next: CellType) => {
    setCellType(next);
    if (next === 'animal' && ['vakuol', 'dinding', 'kloroplas'].includes(selectedId)) {
      setSelectedId('nukleus');
    }
  };

  const handleSelectOrganelle = (orgId: string) => {
    setSelectedId(orgId);
    if (allSolved) return;

    const q = CHALLENGE_QUESTIONS[challengeIdx];
    if (orgId === q.targetId) {
      if (!solvedSteps[challengeIdx]) {
        const nextSolved = [...solvedSteps];
        nextSolved[challengeIdx] = true;
        setSolvedSteps(nextSolved);
        setChallengeScore((s) => s + 1);
      }
      setFeedback({
        ok: true,
        text: `Tepat! ${ORGANELLES.find((o) => o.id === orgId)?.name} dikenal pasti.`,
      });
      if (challengeIdx < CHALLENGE_QUESTIONS.length - 1) {
        setTimeout(() => {
          setChallengeIdx((i) => Math.min(CHALLENGE_QUESTIONS.length - 1, i + 1));
          setFeedback(null);
        }, 900);
      }
    } else {
      setFeedback({
        ok: false,
        text: `Belum tepat. Petunjuk: ${q.hint}`,
      });
    }
  };

  const handleReset = () => {
    setCellType('plant');
    setSelectedId('nukleus');
    setChallengeIdx(0);
    setChallengeScore(0);
    setSolvedSteps([false, false, false]);
    setFeedback(null);
  };

  const isSel = (id: string) => selectedId === id;

  return (
    <LabFrame
      title="Penjelajah Sel Haiwan & Tumbuhan"
      titleEn="Animal & Plant Cell Explorer"
      dlpMode={dlpMode}
      form={1}
      onReset={handleReset}
      onComplete={onComplete}
      statusSlot={
        <span
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold tabular-nums"
          style={{
            backgroundColor: allSolved ? 'var(--success-soft)' : 'var(--accent-primary-soft)',
            color: allSolved ? 'var(--success)' : 'var(--accent-primary)',
          }}
        >
          <Award className="h-3.5 w-3.5" aria-hidden="true" />
          Cabaran: {challengeScore}/3
        </span>
      }
    >
      {/* Cell Type Switcher */}
      <div className="flex flex-wrap items-center gap-2 mb-5">
        <button
          type="button"
          onClick={() => handleCellSwitch('animal')}
          className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition-colors cursor-pointer"
          style={{
            backgroundColor: cellType === 'animal' ? 'var(--accent-primary)' : 'var(--bg-muted)',
            color: cellType === 'animal' ? 'var(--ink-on-accent)' : 'var(--ink-primary)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <Microscope className="h-4 w-4" aria-hidden="true" />
          Sel Haiwan {dlpMode ? '(Animal Cell)' : ''}
        </button>
        <button
          type="button"
          onClick={() => handleCellSwitch('plant')}
          className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition-colors cursor-pointer"
          style={{
            backgroundColor: cellType === 'plant' ? 'var(--theme-f1)' : 'var(--bg-muted)',
            color: cellType === 'plant' ? 'var(--ink-on-accent)' : 'var(--ink-primary)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <Microscope className="h-4 w-4" aria-hidden="true" />
          Sel Tumbuhan {dlpMode ? '(Plant Cell)' : ''}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Interactive Cell Diagram SVG */}
        <div
          className="lg:col-span-7 flex flex-col items-center justify-center rounded-xl p-4 min-w-0"
          style={{
            backgroundColor: 'var(--bg-canvas)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          {cellType === 'plant' ? (
            <svg
              viewBox="0 0 420 320"
              className="w-full h-auto max-w-[440px]"
              role="img"
              aria-label="Rajah interaktif sel tumbuhan"
            >
              {/* Dinding Sel (outer rigid hexagon/rounded rectangle) */}
              <rect
                x="28"
                y="24"
                width="364"
                height="272"
                rx="28"
                fill="var(--theme-f1)"
                fillOpacity="0.28"
                stroke={isSel('dinding') ? 'var(--accent-gold)' : 'var(--theme-f1)'}
                strokeWidth={isSel('dinding') ? 5 : 3}
                className="cursor-pointer"
                onClick={() => handleSelectOrganelle('dinding')}
              />
              {/* Membran Sel */}
              <rect
                x="44"
                y="40"
                width="332"
                height="240"
                rx="20"
                fill="var(--theme-f1-soft)"
                stroke={isSel('membran') ? 'var(--accent-primary)' : 'var(--accent-forest)'}
                strokeWidth={isSel('membran') ? 5 : 3}
                className="cursor-pointer"
                onClick={() => handleSelectOrganelle('membran')}
              />
              {/* Sitoplasma clickable interior */}
              <rect
                x="50"
                y="46"
                width="320"
                height="228"
                rx="16"
                fill="var(--bg-mint)"
                stroke={isSel('sitoplasma') ? 'var(--accent-primary)' : 'transparent'}
                strokeWidth={isSel('sitoplasma') ? 3 : 0}
                className="cursor-pointer"
                onClick={() => handleSelectOrganelle('sitoplasma')}
              />
              {/* Vakuol besar */}
              <path
                d="M150,78 C215,65 290,78 295,140 C298,196 245,235 170,225 C120,218 118,165 130,115 C135,92 140,80 150,78 Z"
                fill="var(--theme-f2-soft)"
                stroke={isSel('vakuol') ? 'var(--accent-primary)' : 'var(--theme-f2)'}
                strokeWidth={isSel('vakuol') ? 4.5 : 2}
                className="cursor-pointer"
                onClick={() => handleSelectOrganelle('vakuol')}
              />
              <text
                x="212"
                y="156"
                textAnchor="middle"
                fontSize="12"
                fontWeight="700"
                fill="var(--theme-f2)"
                pointerEvents="none"
              >
                Vakuol
              </text>

              {/* Nukleus */}
              <g
                className="cursor-pointer"
                onClick={() => handleSelectOrganelle('nukleus')}
              >
                <circle
                  cx="102"
                  cy="128"
                  r="34"
                  fill="var(--accent-bot-soft)"
                  stroke={isSel('nukleus') ? 'var(--accent-gold)' : 'var(--accent-bot)'}
                  strokeWidth={isSel('nukleus') ? 4.5 : 2.5}
                />
                <circle cx="102" cy="128" r="12" fill="var(--accent-bot)" />
                <text
                  x="102"
                  y="176"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fill="var(--ink-primary)"
                >
                  Nukleus
                </text>
              </g>

              {/* Kloroplas x3 */}
              {[
                { cx: 325, cy: 96, rot: 15 },
                { cx: 320, cy: 226, rot: -20 },
                { cx: 92, cy: 228, rot: 25 },
              ].map((cp, idx) => (
                <g
                  key={idx}
                  transform={`translate(${cp.cx}, ${cp.cy}) rotate(${cp.rot})`}
                  className="cursor-pointer"
                  onClick={() => handleSelectOrganelle('kloroplas')}
                >
                  <ellipse
                    cx="0"
                    cy="0"
                    rx="24"
                    ry="13"
                    fill="var(--theme-f1)"
                    stroke={isSel('kloroplas') ? 'var(--accent-gold)' : 'var(--accent-forest)'}
                    strokeWidth={isSel('kloroplas') ? 3.5 : 1.5}
                  />
                  <line x1="-14" y1="-3" x2="14" y2="-3" stroke="var(--theme-f1-soft)" strokeWidth="1.5" />
                  <line x1="-14" y1="3" x2="14" y2="3" stroke="var(--theme-f1-soft)" strokeWidth="1.5" />
                </g>
              ))}

              {/* Mitokondria x2 */}
              {[
                { cx: 225, cy: 250, rot: 5 },
                { cx: 332, cy: 162, rot: 80 },
              ].map((m, idx) => (
                <g
                  key={idx}
                  transform={`translate(${m.cx}, ${m.cy}) rotate(${m.rot})`}
                  className="cursor-pointer"
                  onClick={() => handleSelectOrganelle('mitokondria')}
                >
                  <ellipse
                    cx="0"
                    cy="0"
                    rx="22"
                    ry="11"
                    fill="var(--theme-f3)"
                    stroke={isSel('mitokondria') ? 'var(--accent-gold)' : 'var(--danger)'}
                    strokeWidth={isSel('mitokondria') ? 3.5 : 1.5}
                  />
                  <path
                    d="M-14,0 Q-9,-6 -4,0 T6,0 T14,0"
                    fill="none"
                    stroke="var(--bg-surface)"
                    strokeWidth="2"
                  />
                </g>
              ))}

              {/* Labels on border */}
              <text x="210" y="18" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ink-secondary)">
                Klik mana-mana organel pada rajah untuk meneroka
              </text>
            </svg>
          ) : (
            <svg
              viewBox="0 0 420 320"
              className="w-full h-auto max-w-[440px]"
              role="img"
              aria-label="Rajah interaktif sel haiwan"
            >
              {/* Membran Sel (organic oval) */}
              <path
                d="M72,96 C115,44 265,36 334,88 C388,128 386,216 324,258 C258,298 122,292 74,244 C36,204 38,136 72,96 Z"
                fill="var(--accent-gold-soft)"
                stroke={isSel('membran') ? 'var(--accent-primary)' : 'var(--accent-gold)'}
                strokeWidth={isSel('membran') ? 6 : 4}
                className="cursor-pointer"
                onClick={() => handleSelectOrganelle('membran')}
              />
              {/* Sitoplasma */}
              <path
                d="M84,104 C122,56 260,50 322,96 C370,132 368,208 312,246 C252,282 130,278 86,236 C52,200 54,140 84,104 Z"
                fill="var(--bg-surface)"
                fillOpacity="0.65"
                stroke={isSel('sitoplasma') ? 'var(--accent-primary)' : 'transparent'}
                strokeWidth={isSel('sitoplasma') ? 3 : 0}
                className="cursor-pointer"
                onClick={() => handleSelectOrganelle('sitoplasma')}
              />

              {/* Nukleus (central) */}
              <g
                className="cursor-pointer"
                onClick={() => handleSelectOrganelle('nukleus')}
              >
                <circle
                  cx="208"
                  cy="160"
                  r="42"
                  fill="var(--accent-bot-soft)"
                  stroke={isSel('nukleus') ? 'var(--accent-gold)' : 'var(--accent-bot)'}
                  strokeWidth={isSel('nukleus') ? 5 : 2.5}
                />
                <circle cx="208" cy="160" r="15" fill="var(--accent-bot)" />
                <text
                  x="208"
                  y="216"
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="700"
                  fill="var(--ink-primary)"
                >
                  Nukleus
                </text>
              </g>

              {/* Mitokondria x3 */}
              {[
                { cx: 122, cy: 118, rot: -25 },
                { cx: 298, cy: 124, rot: 30 },
                { cx: 280, cy: 224, rot: -15 },
              ].map((m, idx) => (
                <g
                  key={idx}
                  transform={`translate(${m.cx}, ${m.cy}) rotate(${m.rot})`}
                  className="cursor-pointer"
                  onClick={() => handleSelectOrganelle('mitokondria')}
                >
                  <ellipse
                    cx="0"
                    cy="0"
                    rx="25"
                    ry="12"
                    fill="var(--theme-f3)"
                    stroke={isSel('mitokondria') ? 'var(--accent-gold)' : 'var(--danger)'}
                    strokeWidth={isSel('mitokondria') ? 4 : 2}
                  />
                  <path
                    d="M-16,0 Q-10,-7 -4,0 T8,0 T16,0"
                    fill="none"
                    stroke="var(--bg-surface)"
                    strokeWidth="2"
                  />
                </g>
              ))}

              <text x="210" y="22" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ink-secondary)">
                Sel haiwan tiada dinding sel, kloroplas atau vakuol besar
              </text>
            </svg>
          )}

          {/* Quick Pill Selector for Accessibility / Touch */}
          <div className="mt-3 flex flex-wrap justify-center gap-1.5">
            {visibleOrganelles.map((org) => {
              const active = org.id === selectedId;
              return (
                <button
                  key={org.id}
                  type="button"
                  onClick={() => handleSelectOrganelle(org.id)}
                  className="rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer"
                  style={{
                    backgroundColor: active ? 'var(--accent-primary)' : 'var(--bg-muted)',
                    color: active ? 'var(--ink-on-accent)' : 'var(--ink-primary)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  {org.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Info Panel + Mini-Challenge */}
        <div className="lg:col-span-5 flex flex-col gap-4 min-w-0">
          {/* Selected Organelle Details */}
          <div
            className="rounded-xl p-4"
            style={{
              backgroundColor: 'var(--bg-muted)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <h4 className="text-base font-bold" style={{ color: 'var(--ink-primary)' }}>
                  {selectedOrganelle.name}
                  {dlpMode ? ` (${selectedOrganelle.nameEn})` : ''}
                </h4>
                <span
                  className="mt-1 inline-block rounded-full px-2 py-0.5 text-xs font-semibold"
                  style={{
                    backgroundColor:
                      selectedOrganelle.presence === 'plant'
                        ? 'var(--theme-f1-soft)'
                        : 'var(--accent-primary-soft)',
                    color:
                      selectedOrganelle.presence === 'plant'
                        ? 'var(--theme-f1)'
                        : 'var(--accent-primary)',
                  }}
                >
                  {selectedOrganelle.presence === 'plant'
                    ? 'Khas untuk Sel Tumbuhan'
                    : 'Wujud dalam Sel Haiwan & Tumbuhan'}
                </span>
              </div>
            </div>

            <div
              className="mt-3 rounded-lg p-3"
              style={{
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <p className="text-xs font-bold uppercase tracking-wide" style={{ color: 'var(--accent-primary)' }}>
                Analogi Kilang
              </p>
              <p className="mt-0.5 text-sm font-semibold" style={{ color: 'var(--ink-primary)' }}>
                {selectedOrganelle.analogy}
              </p>
            </div>

            <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              <strong>Fungsi:</strong> {selectedOrganelle.functionText}
            </p>
          </div>

          {/* 3-Item Mini Challenge */}
          <div
            className="rounded-xl p-4"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              border: '1.5px solid var(--accent-primary)',
            }}
          >
            <div className="flex items-center gap-2 mb-2">
              <Search className="h-4 w-4" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
              <h4 className="text-sm font-bold" style={{ color: 'var(--ink-primary)' }}>
                Cabaran Cari Organel (3 Item)
              </h4>
            </div>

            {allSolved ? (
              <div
                className="rounded-lg p-3 flex items-center gap-2"
                style={{ backgroundColor: 'var(--success-soft)', color: 'var(--success)' }}
              >
                <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                <p className="text-sm font-bold">
                  Tahniah! Semua 3 organel berjaya dikenal pasti dengan tepat.
                </p>
              </div>
            ) : (
              <>
                <p className="text-sm font-medium leading-relaxed" style={{ color: 'var(--ink-primary)' }}>
                  {currentQuestion.prompt}
                </p>
                {feedback && (
                  <div
                    className="mt-2.5 flex items-start gap-2 rounded-lg p-2.5 text-xs font-semibold"
                    style={{
                      backgroundColor: feedback.ok ? 'var(--success-soft)' : 'var(--danger-soft)',
                      color: feedback.ok ? 'var(--success)' : 'var(--danger)',
                    }}
                  >
                    {feedback.ok ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                    ) : (
                      <XCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                    )}
                    <span>{feedback.text}</span>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </LabFrame>
  );
}
