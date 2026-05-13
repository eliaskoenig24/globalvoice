import Link from "next/link";
import { Globe, Users, BarChart3, ArrowRight } from "lucide-react";

const polls = [
  {
    id: 1,
    question: "Sollten Regierungen weltweit verbindliche Klimaziele bis 2030 einhalten müssen?",
    votes: { yes: 12847, no: 3201 },
    category: "Klima",
    countries: 47,
  },
  {
    id: 2,
    question: "Should the United Nations have the power to enforce global human rights laws?",
    votes: { yes: 8934, no: 5612 },
    category: "Human Rights",
    countries: 93,
  },
  {
    id: 3,
    question: "¿Debería el acceso a internet ser un derecho humano fundamental?",
    votes: { yes: 21043, no: 1987 },
    category: "Digital Rights",
    countries: 128,
  },
];

function PollCard({ poll }: { poll: typeof polls[0] }) {
  const total = poll.votes.yes + poll.votes.no;
  const yesPercent = Math.round((poll.votes.yes / total) * 100);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-shadow">
      <span className="inline-block text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full mb-3">
        {poll.category}
      </span>
      <p className="text-gray-900 font-medium text-lg leading-snug mb-4">
        {poll.question}
      </p>

      <div className="space-y-2 mb-4">
        <div className="flex justify-between text-sm text-gray-600 mb-1">
          <span>Ja / Yes / Sí</span>
          <span className="font-semibold text-green-600">{yesPercent}%</span>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-2">
          <div
            className="bg-green-500 h-2 rounded-full transition-all"
            style={{ width: `${yesPercent}%` }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between text-sm text-gray-500">
        <span className="flex items-center gap-1">
          <Users size={14} />
          {total.toLocaleString()} Stimmen
        </span>
        <span className="flex items-center gap-1">
          <Globe size={14} />
          {poll.countries} Länder
        </span>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Globe className="text-blue-600" size={24} />
            <span className="text-xl font-bold text-gray-900">GlobalVoice</span>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/abstimmungen"
              className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
            >
              Abstimmungen
            </Link>
            <Link
              href="/anmelden"
              className="text-sm bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 transition-colors"
            >
              Mitmachen
            </Link>
          </div>
        </div>
      </nav>

      <section className="max-w-6xl mx-auto px-6 py-20 text-center">
        <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-sm font-medium px-4 py-2 rounded-full mb-6">
          <Globe size={14} />
          Deine Stimme. Für die Welt.
        </div>
        <h1 className="text-5xl font-bold text-gray-900 leading-tight mb-6">
          Demokratie für{" "}
          <span className="text-blue-600">jeden Menschen</span>{" "}
          auf der Welt
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10">
          GlobalVoice gibt dir eine Stimme in den wichtigsten politischen Fragen unserer Zeit —
          kostenlos, offen und für jeden zugänglich, egal wo du lebst.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/abstimmungen"
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Jetzt abstimmen <ArrowRight size={18} />
          </Link>
          <Link
            href="/ueber-uns"
            className="inline-flex items-center gap-2 bg-white text-gray-700 px-8 py-4 rounded-full text-lg font-semibold border border-gray-200 hover:bg-gray-50 transition-colors"
          >
            Mehr erfahren
          </Link>
        </div>
      </section>

      <section className="bg-white border-y border-gray-100 py-10">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-3 gap-8 text-center">
          {[
            { icon: Users, value: "2,4M+", label: "Aktive Nutzer" },
            { icon: Globe, value: "190+", label: "Länder vertreten" },
            { icon: BarChart3, value: "18.000+", label: "Abstimmungen" },
          ].map(({ icon: Icon, value, label }) => (
            <div key={label}>
              <Icon className="mx-auto text-blue-500 mb-2" size={24} />
              <div className="text-3xl font-bold text-gray-900">{value}</div>
              <div className="text-gray-500 text-sm mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Aktuelle Abstimmungen
        </h2>
        <p className="text-gray-500 mb-8">
          Die Welt spricht — sei dabei
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          {polls.map((poll) => (
            <PollCard key={poll.id} poll={poll} />
          ))}
        </div>
        <div className="text-center mt-10">
          <Link
            href="/abstimmungen"
            className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700"
          >
            Alle Abstimmungen anzeigen <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <footer className="border-t border-gray-200 py-10 text-center text-gray-400 text-sm">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Globe size={16} className="text-blue-500" />
          <span className="font-semibold text-gray-600">GlobalVoice</span>
        </div>
        <p>Kostenlos. Offen. Für alle. — Keine Werbung, kein Profit.</p>
      </footer>
    </div>
  );
}
