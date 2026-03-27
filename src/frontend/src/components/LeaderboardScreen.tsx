import { Button } from "@/components/ui/button";
import { questions } from "@/data/questions";
import { cn } from "@/lib/utils";
import { Medal } from "lucide-react";
import { motion } from "motion/react";

export interface LeaderboardEntry {
  name: string;
  score: number;
  timestamp: number;
}

interface LeaderboardScreenProps {
  entries: LeaderboardEntry[];
  onRestart: () => void;
}

export function LeaderboardScreen({
  entries,
  onRestart,
}: LeaderboardScreenProps) {
  const sorted = [...entries].sort(
    (a, b) => b.score - a.score || a.timestamp - b.timestamp,
  );

  const medalColors = [
    "oklch(0.75 0.17 65)", // gold
    "oklch(0.70 0.04 220)", // silver
    "oklch(0.60 0.10 45)", // bronze
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Nav */}
      <header
        className="sticky top-0 z-10 backdrop-blur-md border-b border-border"
        style={{ background: "oklch(0.26 0.07 235 / 0.95)" }}
      >
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{ background: "oklch(0.64 0.12 192)" }}
            >
              <span className="text-white font-bold text-sm">Q</span>
            </div>
            <span className="text-white font-bold tracking-tight">
              QuAD QUEST
            </span>
          </div>
          <Button
            data-ocid="leaderboard.primary_button"
            size="sm"
            className="rounded-full font-semibold"
            style={{ background: "oklch(0.64 0.12 192)", color: "white" }}
            onClick={onRestart}
          >
            Начать заново
          </Button>
        </div>
      </header>

      <main className="flex-1 max-w-2xl mx-auto w-full px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="text-center mb-8">
            <Medal
              className="mx-auto mb-3 h-12 w-12"
              style={{ color: "oklch(0.75 0.17 65)" }}
            />
            <h1 className="text-3xl font-bold text-navy">Таблица лидеров</h1>
            <p className="text-muted-foreground text-sm mt-1">
              Результаты текущей сессии
            </p>
          </div>

          {sorted.length === 0 ? (
            <div
              data-ocid="leaderboard.empty_state"
              className="bg-card rounded-2xl border border-border shadow-card p-12 text-center"
            >
              <p className="text-muted-foreground">
                Пока нет результатов. Пройдите тест первым!
              </p>
              <Button
                data-ocid="leaderboard.cancel_button"
                className="mt-4 rounded-full"
                style={{ background: "oklch(0.64 0.12 192)", color: "white" }}
                onClick={onRestart}
              >
                Начать тест
              </Button>
            </div>
          ) : (
            <div className="bg-card rounded-2xl border border-border shadow-card overflow-hidden">
              {sorted.map((entry, i) => (
                <motion.div
                  key={`${entry.name}-${entry.timestamp}`}
                  data-ocid={`leaderboard.item.${i + 1}`}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                  className={cn(
                    "flex items-center gap-4 px-6 py-4 border-b border-border last:border-b-0",
                    i === 0 && "bg-score-bg/60",
                  )}
                >
                  {/* Rank */}
                  <div
                    className="shrink-0 w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm"
                    style={{
                      background:
                        i < 3 ? medalColors[i] : "oklch(0.93 0.01 210)",
                      color: i < 3 ? "white" : "oklch(0.55 0.03 220)",
                    }}
                  >
                    {i + 1}
                  </div>

                  {/* Name */}
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-navy truncate">
                      {entry.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {Math.round((entry.score / questions.length) * 100)}%
                      верных ответов
                    </p>
                  </div>

                  {/* Score */}
                  <div className="shrink-0 text-right">
                    <p className="text-xl font-bold text-navy">{entry.score}</p>
                    <p className="text-xs text-muted-foreground">
                      из {questions.length}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </main>
    </div>
  );
}
