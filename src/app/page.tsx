"use client";

import { useState } from "react";

type Stats = {
  economy: number;
  military: number;
  popularity: number;
  environment: number;
  diplomacy: number;
};

type Leader = {
  id: string;
  name: string;
  country: string;
  flag: string;
  title: string;
  description: string;
  stats: Stats;
  color: string;
};

type Choice = {
  text: string;
  effects: Partial<Stats>;
  consequence: string;
};

type Scenario = {
  id: string;
  title: string;
  description: string;
  choices: [Choice, Choice, Choice];
};

type GameState = "menu" | "leader-select" | "briefing" | "playing" | "result";

const leaders: Leader[] = [
  {
    id: "usa",
    name: "James Walker",
    country: "Vereinigte Staaten",
    flag: "🇺🇸",
    title: "Präsident der USA",
    description: "Du führst die mächtigste Nation der Welt. Dein gespaltenes Land erwartet Führungsstärke — doch jede Entscheidung hat einen Preis.",
    stats: { economy: 65, military: 90, popularity: 45, environment: 40, diplomacy: 60 },
    color: "from-blue-900 to-red-900",
  },
  {
    id: "germany",
    name: "Anna Becker",
    country: "Deutschland",
    flag: "🇩🇪",
    title: "Bundeskanzlerin",
    description: "Europa schaut auf dich. Als stärkste Wirtschaft der EU trägst du Verantwortung — für Deutschland und für einen ganzen Kontinent.",
    stats: { economy: 70, military: 45, popularity: 52, environment: 65, diplomacy: 75 },
    color: "from-yellow-800 to-gray-900",
  },
  {
    id: "ukraine",
    name: "Oleksiy Kovalenko",
    country: "Ukraine",
    flag: "🇺🇦",
    title: "Präsident der Ukraine",
    description: "Dein Land kämpft um seine Existenz. Jede Entscheidung kann über Krieg oder Frieden entscheiden — und über das Schicksal von Millionen Menschen.",
    stats: { economy: 30, military: 55, popularity: 78, environment: 35, diplomacy: 60 },
    color: "from-blue-700 to-yellow-600",
  },
  {
    id: "china",
    name: "Wei Zhongyang",
    country: "China",
    flag: "🇨🇳",
    title: "Generalsekretär",
    description: "1,4 Milliarden Menschen, eine aufsteigende Supermacht. Du balancierst Wirtschaftswachstum, Machtanspruch und internationalen Druck.",
    stats: { economy: 72, military: 80, popularity: 60, environment: 35, diplomacy: 55 },
    color: "from-red-900 to-yellow-800",
  },
  {
    id: "france",
    name: "Claire Moreau",
    country: "Frankreich",
    flag: "🇫🇷",
    title: "Präsidentin Frankreichs",
    description: "Straßenproteste, EU-Reformen, nukleares Erbe. Frankreich ist stolz und schwer zu regieren — doch du hast einen Plan.",
    stats: { economy: 60, military: 65, popularity: 38, environment: 58, diplomacy: 70 },
    color: "from-blue-800 to-red-800",
  },
  {
    id: "brazil",
    name: "Rafael Costa",
    country: "Brasilien",
    flag: "🇧🇷",
    title: "Präsident Brasiliens",
    description: "Der Amazonas, die größte Demokratie Südamerikas, eine junge Bevölkerung voller Hoffnung. Deine Entscheidungen betreffen den ganzen Planeten.",
    stats: { economy: 50, military: 45, popularity: 55, environment: 50, diplomacy: 50 },
    color: "from-green-900 to-yellow-700",
  },
];

const scenarios: Scenario[] = [
  {
    id: "climate",
    title: "Klimagipfel in New York",
    description: "Die UN fordert alle Nationen auf, ein verbindliches Klimaabkommen zu unterzeichnen. Es verpflichtet zur Halbierung der CO₂-Emissionen bis 2035 — auf Kosten von Industrie und Arbeitsplätzen.",
    choices: [
      {
        text: "Vollständig unterzeichnen",
        effects: { environment: 20, popularity: -8, economy: -12, diplomacy: 15 },
        consequence: "Die Welt applaudiert. Zu Hause protestieren Arbeiter in der Industrieregion.",
      },
      {
        text: "Mit Einschränkungen unterzeichnen",
        effects: { environment: 8, diplomacy: 5, popularity: 3 },
        consequence: "Ein Kompromiss. Niemand ist vollständig zufrieden — aber niemand ist wütend.",
      },
      {
        text: "Ablehnen",
        effects: { economy: 10, environment: -20, diplomacy: -15, popularity: -5 },
        consequence: "Internationale Kritik. Deine Industrie atmet auf.",
      },
    ],
  },
  {
    id: "migration",
    title: "Migrationskrise an der Grenze",
    description: "300.000 Flüchtlinge stehen an deiner Grenze. Menschenrechtsorganisationen fordern Einlass. Nationalisten drohen mit Protesten. Du musst entscheiden.",
    choices: [
      {
        text: "Grenzen öffnen",
        effects: { popularity: -12, diplomacy: 10, economy: -5 },
        consequence: "Humanitäre Organisationen loben dich. Rechte Parteien gewinnen in Umfragen.",
      },
      {
        text: "Kontrolliertes Aufnahmeprogramm",
        effects: { popularity: 5, diplomacy: 5, economy: -3 },
        consequence: "Ein schwieriger Mittelweg. Die Lage stabilisiert sich langsam.",
      },
      {
        text: "Grenzen schließen",
        effects: { popularity: 8, diplomacy: -15, environment: -3 },
        consequence: "Deine Basis jubelt. Brüssel und Washington sind empört.",
      },
    ],
  },
  {
    id: "economy",
    title: "Wirtschaftskrise",
    description: "Die Inflation hat 9% erreicht. Die Zentralbank empfiehlt drastische Sparmaßnahmen. Dein Finanzminister warnt vor Massenarbeitslosigkeit ohne Konjunkturpaket.",
    choices: [
      {
        text: "Sparmaßnahmen einführen",
        effects: { economy: 10, popularity: -18, diplomacy: 5 },
        consequence: "Die Märkte beruhigen sich. Streiks lähmen das Land.",
      },
      {
        text: "Konjunkturpaket verabschieden",
        effects: { economy: -8, popularity: 15, environment: -5 },
        consequence: "Die Bevölkerung ist erleichtert. Die Staatsverschuldung steigt.",
      },
      {
        text: "Internationale Hilfe beantragen",
        effects: { economy: 5, diplomacy: -10, popularity: -8 },
        consequence: "Finanzielle Stabilität — aber das Ausland stellt Bedingungen.",
      },
    ],
  },
  {
    id: "military",
    title: "Militärkonflikt an der Grenze",
    description: "Ein Nachbarland hat Truppen an deiner Grenze zusammengezogen. Dein Verteidigungsminister empfiehlt Gegenmobilisierung. Diplomaten raten zu Verhandlungen.",
    choices: [
      {
        text: "Eigene Truppen mobilisieren",
        effects: { military: 15, diplomacy: -20, economy: -10, popularity: 5 },
        consequence: "Stärke wird demonstriert. Die Spannung eskaliert gefährlich.",
      },
      {
        text: "Diplomatische Verhandlungen einleiten",
        effects: { diplomacy: 20, popularity: 8, military: -5 },
        consequence: "Ein Gipfeltreffen wird vereinbart. Die Krise entspannt sich.",
      },
      {
        text: "UN um Vermittlung bitten",
        effects: { diplomacy: 10, military: 5, popularity: -5 },
        consequence: "Internationale Unterstützung — aber du schuldest Gefallen.",
      },
    ],
  },
  {
    id: "tech",
    title: "KI-Regulierung",
    description: "Tech-Konzerne setzen KI ein, die tausende Jobs vernichtet. Aktivisten fordern strenge Regulierung. Die Industrie warnt vor Innovationsverlust.",
    choices: [
      {
        text: "Strenge KI-Gesetze einführen",
        effects: { popularity: 12, economy: -8, diplomacy: 5 },
        consequence: "Du wirst zum Vorbild für andere Länder. Tech-Firmen drohen mit Abwanderung.",
      },
      {
        text: "Selbstregulierung der Industrie erlauben",
        effects: { economy: 10, popularity: -8, environment: -3 },
        consequence: "Wirtschaftswachstum bleibt stark. Kritiker nennen dich käuflich.",
      },
      {
        text: "Internationale KI-Kommission gründen",
        effects: { diplomacy: 15, popularity: 5, economy: -3 },
        consequence: "Ein globaler Rahmen entsteht langsam. Dein Land gilt als Vorreiter.",
      },
    ],
  },
  {
    id: "energy",
    title: "Energiekrise",
    description: "Die Gaspreise sind explodiert. Millionen Haushalte können ihre Heizung nicht bezahlen. Du kannst Kernkraft verlängern, Erneuerbare subventionieren — oder billig von Autokratien kaufen.",
    choices: [
      {
        text: "Atomkraftwerke weiterbetreiben",
        effects: { economy: 12, environment: -8, popularity: -5 },
        consequence: "Energie ist günstig und stabil. Umweltverbände protestieren massiv.",
      },
      {
        text: "Milliarden in Erneuerbare investieren",
        effects: { environment: 20, economy: -10, popularity: 10 },
        consequence: "Langfristig die richtige Entscheidung. Kurzfristig sind die Preise hoch.",
      },
      {
        text: "Günstige Energie aus Autokratien kaufen",
        effects: { economy: 8, diplomacy: -15, popularity: 3 },
        consequence: "Sofortige Entlastung. Aber du machst dich abhängig.",
      },
    ],
  },
  {
    id: "corruption",
    title: "Korruptionsskandal",
    description: "Ein Minister deines Kabinetts steht im Verdacht, Bestechungsgelder angenommen zu haben. Beweise sind vorhanden — aber er ist dein engster Verbündeter.",
    choices: [
      {
        text: "Sofort entlassen und anklagen",
        effects: { popularity: 18, diplomacy: 5, economy: -3 },
        consequence: "Dein Ansehen als Saubermann steigt enorm. Du verlierst einen wichtigen Verbündeten.",
      },
      {
        text: "Interne Untersuchung einleiten",
        effects: { popularity: -5, economy: 3 },
        consequence: "Zeit gewonnen — aber Medien nennen es Verschleierung.",
      },
      {
        text: "Öffentlich verteidigen",
        effects: { popularity: -20, economy: 5, diplomacy: -5 },
        consequence: "Loyalität gezeigt. Dein Ruf leidet massiv.",
      },
    ],
  },
  {
    id: "pandemic",
    title: "Neues Virus",
    description: "Ein neues Virus breitet sich aus. Wissenschaftler empfehlen sofortigen Lockdown. Wirtschaftsverbände warnen vor dem Kollaps. Du hast 48 Stunden.",
    choices: [
      {
        text: "Sofortiger nationaler Lockdown",
        effects: { popularity: -10, economy: -15, environment: 5 },
        consequence: "Das Virus wird eingedämmt. Die Wirtschaft bricht ein.",
      },
      {
        text: "Regionale Maßnahmen + Impfkampagne",
        effects: { popularity: 5, economy: -5, diplomacy: 5 },
        consequence: "Ein schwieriger Balanceakt — der sich langsam auszahlt.",
      },
      {
        text: "Wirtschaft offenhalten",
        effects: { economy: 8, popularity: -15, diplomacy: -8 },
        consequence: "Die Wirtschaft läuft — aber die Todeszahlen steigen. Internationale Kritik.",
      },
    ],
  },
];

function StatBar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="mb-2">
      <div className="flex justify-between text-xs mb-1">
        <span className="text-gray-400">{label}</span>
        <span className="text-white font-bold">{value}</span>
      </div>
      <div className="h-2 bg-gray-700 rounded-full">
        <div
          className={`h-2 rounded-full transition-all duration-500 ${color}`}
          style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
        />
      </div>
    </div>
  );
}

export default function Game() {
  const [gameState, setGameState] = useState<GameState>("menu");
  const [selectedLeader, setSelectedLeader] = useState<Leader | null>(null);
  const [stats, setStats] = useState<Stats>({ economy: 0, military: 0, popularity: 0, environment: 0, diplomacy: 0 });
  const [currentScenarioIndex, setCurrentScenarioIndex] = useState(0);
  const [gameScenarios, setGameScenarios] = useState<Scenario[]>([]);
  const [lastConsequence, setLastConsequence] = useState<string | null>(null);
  const [choiceMade, setChoiceMade] = useState(false);

  const startGame = (leader: Leader) => {
    setSelectedLeader(leader);
    setStats(leader.stats);
    const shuffled = [...scenarios].sort(() => Math.random() - 0.5).slice(0, 6);
    setGameScenarios(shuffled);
    setCurrentScenarioIndex(0);
    setLastConsequence(null);
    setChoiceMade(false);
    setGameState("briefing");
  };

  const makeChoice = (choice: Choice) => {
    setChoiceMade(true);
    setLastConsequence(choice.consequence);
    setStats(prev => {
      const next = { ...prev };
      for (const [key, val] of Object.entries(choice.effects)) {
        next[key as keyof Stats] = Math.max(0, Math.min(100, prev[key as keyof Stats] + (val ?? 0)));
      }
      return next;
    });
  };

  const nextScenario = () => {
    setChoiceMade(false);
    setLastConsequence(null);
    if (currentScenarioIndex + 1 >= gameScenarios.length) {
      setGameState("result");
    } else {
      setCurrentScenarioIndex(i => i + 1);
    }
  };

  const getLegacy = () => {
    const avg = Object.values(stats).reduce((a, b) => a + b, 0) / 5;
    if (avg >= 70) return { title: "Staatsmann des Jahrhunderts", desc: "Dein Name wird in Geschichtsbüchern stehen. Du hast dein Land und die Welt besser hinterlassen.", color: "text-yellow-400" };
    if (avg >= 55) return { title: "Respektierter Staatsführer", desc: "Du hast solide regiert. Das Land steht gut da. Die Geschichte wird fair über dich urteilen.", color: "text-green-400" };
    if (avg >= 40) return { title: "Umstrittene Führungsperson", desc: "Deine Amtszeit war schwierig. Einige bewundern dich, viele nicht.", color: "text-yellow-600" };
    return { title: "Gescheiterter Staatsführer", desc: "Deine Entscheidungen haben das Land geschwächt. Die Geschichte wird hart über dich urteilen.", color: "text-red-400" };
  };

  if (gameState === "menu") {
    return (
      <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center p-6 text-white">
        <div className="text-7xl mb-6">🌍</div>
        <h1 className="text-5xl font-bold mb-3 text-center">World Stage</h1>
        <p className="text-gray-400 text-center mb-2 max-w-md text-lg">
          Du bist Staatsoberhaupt. Jede Entscheidung hat Konsequenzen.
        </p>
        <p className="text-gray-600 text-sm text-center mb-10">6 globale Krisen · 6 Staatsoberhäupter · Unzählige Enden</p>
        <button
          onClick={() => setGameState("leader-select")}
          className="bg-white text-black font-bold px-10 py-4 rounded-full text-lg hover:bg-gray-200 transition"
        >
          Spiel starten →
        </button>
      </div>
    );
  }

  if (gameState === "leader-select") {
    return (
      <div className="min-h-screen bg-gray-950 p-6 text-white">
        <h2 className="text-2xl font-bold text-center mb-2">Wähle dein Land</h2>
        <p className="text-gray-400 text-center mb-6 text-sm">Jede Nation hat eigene Stärken, Schwächen und Herausforderungen</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto">
          {leaders.map(leader => (
            <button
              key={leader.id}
              onClick={() => startGame(leader)}
              className={`bg-gradient-to-br ${leader.color} p-5 rounded-2xl text-left hover:scale-105 transition border border-white/10`}
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="text-4xl">{leader.flag}</span>
                <div>
                  <div className="font-bold text-lg">{leader.name}</div>
                  <div className="text-white/70 text-sm">{leader.title}</div>
                </div>
              </div>
              <p className="text-white/80 text-sm leading-relaxed">{leader.description}</p>
              <div className="mt-3 grid grid-cols-3 gap-1 text-xs text-white/60">
                <span>💰 {leader.stats.economy}</span>
                <span>⚔️ {leader.stats.military}</span>
                <span>👥 {leader.stats.popularity}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (gameState === "briefing" && selectedLeader) {
    return (
      <div className={`min-h-screen bg-gradient-to-b ${selectedLeader.color} flex flex-col items-center justify-center p-6 text-white`}>
        <div className="text-7xl mb-4">{selectedLeader.flag}</div>
        <p className="text-white/70 text-sm mb-1">{selectedLeader.title}</p>
        <h2 className="text-3xl font-bold mb-6">{selectedLeader.name}</h2>
        <p className="text-white/90 text-center max-w-md mb-8 text-lg leading-relaxed">{selectedLeader.description}</p>
        <div className="bg-black/30 rounded-2xl p-5 w-full max-w-md mb-8">
          <p className="text-white/50 text-xs mb-3 uppercase tracking-wider">Ausgangslage</p>
          <StatBar label="💰 Wirtschaft" value={selectedLeader.stats.economy} color="bg-green-500" />
          <StatBar label="⚔️ Militär" value={selectedLeader.stats.military} color="bg-red-500" />
          <StatBar label="👥 Popularität" value={selectedLeader.stats.popularity} color="bg-blue-500" />
          <StatBar label="🌿 Umwelt" value={selectedLeader.stats.environment} color="bg-emerald-500" />
          <StatBar label="🤝 Diplomatie" value={selectedLeader.stats.diplomacy} color="bg-purple-500" />
        </div>
        <button
          onClick={() => setGameState("playing")}
          className="bg-white text-black font-bold px-8 py-4 rounded-full text-lg hover:bg-gray-200 transition"
        >
          Amt übernehmen →
        </button>
      </div>
    );
  }

  if (gameState === "playing" && gameScenarios.length > 0 && selectedLeader) {
    const scenario = gameScenarios[currentScenarioIndex];
    return (
      <div className="min-h-screen bg-gray-950 text-white p-4 pb-10">
        <div className="max-w-2xl mx-auto">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl">{selectedLeader.flag}</span>
              <span className="text-sm text-gray-400">{selectedLeader.name}</span>
            </div>
            <div className="text-sm text-gray-500">
              Krise {currentScenarioIndex + 1} / {gameScenarios.length}
            </div>
          </div>

          <div className="bg-gray-900 rounded-xl p-3 mb-4 grid grid-cols-5 gap-2 text-center text-xs">
            {([ ["💰", stats.economy], ["⚔️", stats.military], ["👥", stats.popularity], ["🌿", stats.environment], ["🤝", stats.diplomacy] ] as [string, number][]).map(([icon, value]) => (
              <div key={icon}>
                <div>{icon}</div>
                <div className={`font-bold text-sm ${value < 25 ? "text-red-400" : value > 70 ? "text-green-400" : "text-white"}`}>{value}</div>
              </div>
            ))}
          </div>

          <div className="bg-gray-900 rounded-2xl p-5 mb-4">
            <div className="text-xs text-gray-500 uppercase tracking-wider mb-2">Aktuelle Krise</div>
            <h3 className="text-xl font-bold mb-3">{scenario.title}</h3>
            <p className="text-gray-300 leading-relaxed">{scenario.description}</p>
          </div>

          {lastConsequence && (
            <div className="bg-yellow-900/40 border border-yellow-600/30 rounded-xl p-4 mb-4">
              <p className="text-yellow-200 text-sm">📰 {lastConsequence}</p>
            </div>
          )}

          {!choiceMade ? (
            <div className="space-y-3">
              {scenario.choices.map((choice, i) => (
                <button
                  key={i}
                  onClick={() => makeChoice(choice)}
                  className="w-full bg-gray-800 hover:bg-gray-700 border border-gray-700 hover:border-gray-500 rounded-xl p-4 text-left transition"
                >
                  <span className="text-gray-500 text-sm mr-2">{["A", "B", "C"][i]}.</span>
                  {choice.text}
                </button>
              ))}
            </div>
          ) : (
            <button
              onClick={nextScenario}
              className="w-full bg-white text-black font-bold py-4 rounded-xl hover:bg-gray-200 transition"
            >
              {currentScenarioIndex + 1 >= gameScenarios.length ? "Bilanz ziehen →" : "Nächste Krise →"}
            </button>
          )}
        </div>
      </div>
    );
  }

  if (gameState === "result" && selectedLeader) {
    const legacy = getLegacy();
    const avg = Math.round(Object.values(stats).reduce((a, b) => a + b, 0) / 5);
    return (
      <div className="min-h-screen bg-gray-950 text-white p-6 flex flex-col items-center justify-center">
        <div className="text-6xl mb-4">{selectedLeader.flag}</div>
        <p className="text-gray-500 mb-2 text-sm uppercase tracking-wider">Amtszeit beendet</p>
        <h2 className={`text-2xl font-bold mb-3 text-center ${legacy.color}`}>{legacy.title}</h2>
        <p className="text-gray-300 text-center max-w-md mb-8 leading-relaxed">{legacy.desc}</p>

        <div className="bg-gray-900 rounded-2xl p-5 w-full max-w-md mb-8">
          <p className="text-gray-500 text-xs uppercase tracking-wider mb-3">Abschlussbilanz</p>
          <StatBar label="💰 Wirtschaft" value={stats.economy} color="bg-green-500" />
          <StatBar label="⚔️ Militär" value={stats.military} color="bg-red-500" />
          <StatBar label="👥 Popularität" value={stats.popularity} color="bg-blue-500" />
          <StatBar label="🌿 Umwelt" value={stats.environment} color="bg-emerald-500" />
          <StatBar label="🤝 Diplomatie" value={stats.diplomacy} color="bg-purple-500" />
          <div className="mt-4 pt-4 border-t border-gray-700 text-center">
            <span className="text-gray-400 text-sm">Gesamtpunktzahl: </span>
            <span className={`font-bold text-2xl ${legacy.color}`}>{avg} / 100</span>
          </div>
        </div>

        <button
          onClick={() => setGameState("menu")}
          className="bg-white text-black font-bold px-8 py-4 rounded-full hover:bg-gray-200 transition"
        >
          Nochmal spielen
        </button>
      </div>
    );
  }

  return null;
}
