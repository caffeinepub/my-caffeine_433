import { Button } from "@/components/ui/button";
import { questions } from "@/data/questions";
import { cn } from "@/lib/utils";
import { CheckCircle, XCircle } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

interface QuizScreenProps {
  playerName: string;
  onComplete: (answers: string[]) => void;
  onRestart: () => void;
}

export function QuizScreen({
  playerName,
  onComplete,
  onRestart,
}: QuizScreenProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [answers, setAnswers] = useState<string[]>([]);

  const question = questions[currentIndex];
  const isCorrect = selected === question.answer;
  const score = answers.filter((a, i) => a === questions[i].answer).length;

  function handleSubmit() {
    if (!selected) return;
    setSubmitted(true);
  }

  function handleNext() {
    const newAnswers = [...answers, selected!];
    if (currentIndex + 1 >= questions.length) {
      onComplete(newAnswers);
    } else {
      setAnswers(newAnswers);
      setCurrentIndex((prev) => prev + 1);
      setSelected(null);
      setSubmitted(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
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
          <div className="flex items-center gap-3">
            <span className="text-white/70 text-sm">
              Игрок:{" "}
              <span className="text-white font-semibold">{playerName}</span>
            </span>
            <Button
              data-ocid="quiz.secondary_button"
              size="sm"
              variant="outline"
              className="rounded-full text-white border-white/30 hover:bg-white/10 bg-transparent"
              onClick={onRestart}
            >
              К началу
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-[65%_35%] gap-6">
          <div className="space-y-4">
            <div className="flex gap-1.5">
              {questions.map((q, i) => (
                <div
                  key={q.id}
                  data-ocid="quiz.tab"
                  className="flex-1 h-2 rounded-full transition-all duration-300"
                  style={{
                    background:
                      i < currentIndex
                        ? "oklch(0.64 0.12 192)"
                        : i === currentIndex
                          ? "oklch(0.64 0.12 192 / 0.6)"
                          : "oklch(0.64 0.12 192 / 0.2)",
                  }}
                />
              ))}
            </div>
            <p className="text-xs text-muted-foreground">
              Вопрос {currentIndex + 1} из {questions.length}
            </p>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-card rounded-2xl shadow-card border border-border p-6"
              >
                <div className="flex items-start gap-3 mb-6">
                  <span
                    className="shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold text-white"
                    style={{ background: "oklch(0.64 0.12 192)" }}
                  >
                    {currentIndex + 1}
                  </span>
                  <p className="text-foreground font-semibold text-base leading-relaxed">
                    {question.text}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {question.options.map((opt) => {
                    const isSelected = selected === opt.letter;
                    const isAnswerCorrect = opt.letter === question.answer;
                    let borderStyle = "border-border";
                    let bgStyle = {};
                    let textStyle = "text-foreground";

                    if (submitted) {
                      if (isAnswerCorrect) {
                        borderStyle = "border-success ring-2 ring-success/30";
                        bgStyle = { background: "oklch(0.65 0.18 145 / 0.1)" };
                        textStyle = "text-foreground";
                      } else if (isSelected && !isAnswerCorrect) {
                        borderStyle =
                          "border-destructive ring-2 ring-destructive/30";
                        bgStyle = {
                          background: "oklch(0.577 0.245 27.325 / 0.1)",
                        };
                      }
                    } else if (isSelected) {
                      borderStyle = "border-accent";
                      bgStyle = { background: "oklch(0.75 0.17 65)" };
                      textStyle = "text-white";
                    }

                    return (
                      <button
                        type="button"
                        key={opt.letter}
                        data-ocid="quiz.toggle"
                        disabled={submitted}
                        onClick={() => setSelected(opt.letter)}
                        className={cn(
                          "flex items-center gap-3 p-3 rounded-xl border-2 transition-all duration-200 text-left hover:border-primary/50 disabled:cursor-default",
                          borderStyle,
                          !submitted && !isSelected && "hover:bg-primary/5",
                        )}
                        style={bgStyle}
                      >
                        <span
                          className={cn(
                            "shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold border",
                            isSelected && !submitted
                              ? "bg-white/30 border-white/50 text-white"
                              : "border-border bg-muted text-muted-foreground",
                          )}
                        >
                          {opt.letter}
                        </span>
                        <span className={cn("text-sm font-medium", textStyle)}>
                          {opt.text}
                        </span>
                        {submitted && isAnswerCorrect && (
                          <CheckCircle className="ml-auto h-4 w-4 text-success shrink-0" />
                        )}
                        {submitted && isSelected && !isAnswerCorrect && (
                          <XCircle className="ml-auto h-4 w-4 text-destructive shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={cn(
                      "mt-4 px-4 py-3 rounded-xl text-sm font-semibold",
                      isCorrect
                        ? "bg-success/10 text-success"
                        : "bg-destructive/10 text-destructive",
                    )}
                  >
                    {isCorrect
                      ? "✓ Правильно!"
                      : `✗ Неверно. Правильный ответ: ${question.answer}`}
                  </motion.div>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="flex justify-end">
              {!submitted ? (
                <Button
                  data-ocid="quiz.submit_button"
                  disabled={!selected}
                  className="rounded-full px-8 h-11 font-semibold"
                  style={{ background: "oklch(0.64 0.12 192)", color: "white" }}
                  onClick={handleSubmit}
                >
                  Ответить
                </Button>
              ) : (
                <Button
                  data-ocid="quiz.primary_button"
                  className="rounded-full px-8 h-11 font-semibold"
                  style={{ background: "oklch(0.64 0.12 192)", color: "white" }}
                  onClick={handleNext}
                >
                  {currentIndex + 1 < questions.length
                    ? "Следующий вопрос →"
                    : "Завершить тест"}
                </Button>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <div
              className="rounded-2xl border border-border shadow-card p-5"
              style={{ background: "oklch(0.90 0.06 80)" }}
            >
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-1">
                Текущий счёт
              </p>
              <p className="text-4xl font-bold text-navy">{score}</p>
              <p className="text-sm text-muted-foreground">
                из {currentIndex} отвечено
              </p>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="bg-card rounded-xl p-3 text-center shadow-xs">
                  <p className="text-xl font-bold text-success">{score}</p>
                  <p className="text-xs text-muted-foreground">Верно</p>
                </div>
                <div className="bg-card rounded-xl p-3 text-center shadow-xs">
                  <p className="text-xl font-bold text-destructive">
                    {currentIndex - score}
                  </p>
                  <p className="text-xs text-muted-foreground">Ошибок</p>
                </div>
              </div>
            </div>

            {answers.length > 0 && (
              <div className="bg-card rounded-2xl border border-border shadow-card p-5">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3">
                  История ответов
                </p>
                <div className="space-y-1.5">
                  {answers.map((ans, i) => (
                    <div
                      key={questions[i].id}
                      className="flex items-center justify-between text-sm"
                    >
                      <span className="text-muted-foreground">
                        Вопрос {i + 1}
                      </span>
                      <span
                        className={cn(
                          "font-bold px-2 py-0.5 rounded-md text-xs",
                          ans === questions[i].answer
                            ? "bg-success/15 text-success"
                            : "bg-destructive/15 text-destructive",
                        )}
                      >
                        {ans === questions[i].answer ? "✓" : "✗"} {ans}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
