import { GeometricBackground } from "@/components/GeometricBackground";
import {
  type LeaderboardEntry,
  LeaderboardScreen,
} from "@/components/LeaderboardScreen";
import { QuizScreen } from "@/components/QuizScreen";
import { ResultsScreen } from "@/components/ResultsScreen";
import { StartScreen } from "@/components/StartScreen";
import { questions } from "@/data/questions";
import { useState } from "react";

type Screen = "start" | "quiz" | "results" | "leaderboard";

export default function App() {
  const [screen, setScreen] = useState<Screen>("start");
  const [playerName, setPlayerName] = useState("");
  const [answers, setAnswers] = useState<string[]>([]);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);

  function handleStart(name: string) {
    setPlayerName(name);
    setAnswers([]);
    setScreen("quiz");
  }

  function handleComplete(finalAnswers: string[]) {
    const score = finalAnswers.filter(
      (a, i) => a === questions[i].answer,
    ).length;
    setAnswers(finalAnswers);
    setLeaderboard((prev) => [
      ...prev,
      { name: playerName, score, timestamp: Date.now() },
    ]);
    setScreen("results");
  }

  function handleRestart() {
    setAnswers([]);
    setScreen("start");
  }

  return (
    <div className="relative min-h-screen font-jakarta">
      <GeometricBackground />

      {screen === "start" && <StartScreen onStart={handleStart} />}

      {screen === "quiz" && (
        <QuizScreen
          playerName={playerName}
          onComplete={handleComplete}
          onRestart={handleRestart}
        />
      )}

      {screen === "results" && (
        <ResultsScreen
          playerName={playerName}
          answers={answers}
          onLeaderboard={() => setScreen("leaderboard")}
          onRestart={handleRestart}
        />
      )}

      {screen === "leaderboard" && (
        <LeaderboardScreen entries={leaderboard} onRestart={handleRestart} />
      )}

      {/* Footer */}
      <footer className="text-center py-4 text-xs text-muted-foreground">
        © {new Date().getFullYear()}. Built with ❤️ using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-primary"
        >
          caffeine.ai
        </a>
      </footer>
    </div>
  );
}
