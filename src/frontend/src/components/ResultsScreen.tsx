import { Button } from "@/components/ui/button";
import { questions } from "@/data/questions";
import { cn } from "@/lib/utils";
import { CheckCircle, Trophy, XCircle } from "lucide-react";
import { motion } from "motion/react";

interface ResultsScreenProps {
  playerName: string;
  answers: string[];
  onLeaderboard: () => void;
  onRestart: () => void;
}

export function ResultsScreen({
  playerName,
  answers,
  onLeaderboard,
  onRestart,
}: ResultsScreenProps) {
  const score = answers.filter((a, i) => a === questions[i].answer).length;
  const pct = Math.round((score / questions.length) * 100);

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
            data-ocid="results.secondary_button"
            size="sm"
            variant="outline"
            className="rounded-full text-white border-white/30 hover:bg-white/10 bg-transparent"
            onClick={onRestart}
          >
            Начать заново
          </Button>
        </div>
      </header>

      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-8">
        {/* Score hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-card rounded-2xl shadow-card border border-border p-8 text-center mb-6"
        >
          <Trophy
            className="mx-auto mb-3 h-12 w-12"
            style={{ color: "oklch(0.75 0.17 65)" }}
          />
          <h1 className="text-3xl font-bold text-navy mb-1">{playerName}</h1>
          <p className="text-muted-foreground mb-4">Тест завершён!</p>
          <div
            className="inline-flex items-center gap-2 rounded-full px-6 py-3 mb-4"
            style={{ background: "oklch(0.90 0.06 80)" }}
          >
            <span className="text-4xl font-bold text-navy">{score}</span>
            <span className="text-2xl text-muted-foreground">
              / {questions.length}
            </span>
          </div>
          <p className="text-muted-foreground text-sm">
            Правильных ответов: {pct}%
          </p>

          <div className="flex gap-3 justify-center mt-6">
            <Button
              data-ocid="results.primary_button"
              className="rounded-full px-6 h-11 font-semibold"
              style={{ background: "oklch(0.64 0.12 192)", color: "white" }}
              onClick={onLeaderboard}
            >
              К таблице лидеров
            </Button>
            <Button
              data-ocid="results.cancel_button"
              variant="outline"
              className="rounded-full px-6 h-11 font-semibold border-border"
              onClick={onRestart}
            >
              Начать заново
            </Button>
          </div>
        </motion.div>

        {/* Answers breakdown */}
        <div className="bg-card rounded-2xl shadow-card border border-border p-6">
          <h2 className="font-bold text-navy mb-4">Разбор ответов</h2>
          <div className="space-y-3">
            {questions.map((q, i) => {
              const userAns = answers[i];
              const correct = userAns === q.answer;
              return (
                <motion.div
                  key={q.id}
                  data-ocid={`results.item.${i + 1}`}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className={cn(
                    "flex items-start gap-3 p-3 rounded-xl border",
                    correct
                      ? "border-success/30 bg-success/5"
                      : "border-destructive/30 bg-destructive/5",
                  )}
                >
                  {correct ? (
                    <CheckCircle className="shrink-0 mt-0.5 h-5 w-5 text-success" />
                  ) : (
                    <XCircle className="shrink-0 mt-0.5 h-5 w-5 text-destructive" />
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground line-clamp-2">
                      {q.text}
                    </p>
                    <div className="flex gap-4 mt-1 text-xs text-muted-foreground">
                      <span>
                        Ваш ответ:{" "}
                        <strong
                          className={
                            correct ? "text-success" : "text-destructive"
                          }
                        >
                          {userAns}
                        </strong>
                      </span>
                      {!correct && (
                        <span>
                          Правильно:{" "}
                          <strong className="text-success">{q.answer}</strong>
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}
