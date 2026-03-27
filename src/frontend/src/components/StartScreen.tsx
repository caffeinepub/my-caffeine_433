import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { motion } from "motion/react";
import { useState } from "react";

interface StartScreenProps {
  onStart: (name: string) => void;
}

export function StartScreen({ onStart }: StartScreenProps) {
  const [name, setName] = useState("");

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="bg-card rounded-2xl shadow-card p-10 w-full max-w-md border border-border"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-4">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: "oklch(0.64 0.12 192)" }}
            >
              <span className="text-white font-bold text-lg">Q</span>
            </div>
            <span className="text-2xl font-bold text-navy tracking-tight">
              QuAD QUEST
            </span>
          </div>
          <h1 className="text-3xl font-bold text-navy mb-2">
            Тест по геометрии
          </h1>
          <p className="text-muted-foreground text-sm">
            9 вопросов по теме «Четырёхугольники»
          </p>
        </div>

        {/* Name input */}
        <div className="space-y-2 mb-6">
          <Label
            htmlFor="player-name"
            className="text-foreground font-semibold"
          >
            Ваше имя
          </Label>
          <Input
            id="player-name"
            data-ocid="start.input"
            placeholder="Введите имя..."
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) =>
              e.key === "Enter" && name.trim() && onStart(name.trim())
            }
            className="border-border focus:ring-primary"
          />
        </div>

        <Button
          data-ocid="start.primary_button"
          className="w-full rounded-full h-12 text-base font-semibold"
          style={{ background: "oklch(0.64 0.12 192)", color: "white" }}
          disabled={!name.trim()}
          onClick={() => onStart(name.trim())}
        >
          Начать тест
        </Button>

        <div className="mt-6 grid grid-cols-3 gap-4 text-center">
          {[
            { label: "Вопросов", value: "9" },
            { label: "Тема", value: "Геометрия" },
            { label: "Форма", value: "A–E" },
          ].map((item) => (
            <div key={item.label} className="bg-muted rounded-xl p-3">
              <p className="text-lg font-bold text-navy">{item.value}</p>
              <p className="text-xs text-muted-foreground">{item.label}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
