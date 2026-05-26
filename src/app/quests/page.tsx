"use client";
import { useUserStore, QUESTS } from "@/lib/store";
import { motion } from "framer-motion";
import { CheckCircle2, Circle, Zap } from "lucide-react";

export default function Quests() {
  const { completedQuests, completeQuest } = useUserStore();
  return (
    <div className="min-h-screen p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">🗺️ Quests</h1>
        <div className="space-y-4">
          {QUESTS.map((q, i) => {
            const done = completedQuests.includes(q.id);
            return (
              <motion.div key={q.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }} className={`glass p-4 flex items-center gap-4 cursor-pointer ${done ? "opacity-50" : ""}`} onClick={() => !done && completeQuest(q.id, q.xp)}>
                {done ? <CheckCircle2 className="w-6 h-6 text-green-400" /> : <Circle className="w-6 h-6 text-gray-500" />}
                <div className="flex-1"><div className="font-semibold">{q.title}</div><div className="text-sm text-gray-400">{q.desc}</div></div>
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-0.5 rounded text-xs ${q.difficulty === "Easy" ? "bg-green-500/20 text-green-400" : q.difficulty === "Medium" ? "bg-yellow-500/20 text-yellow-400" : "bg-red-500/20 text-red-400"}`}>{q.difficulty}</span>
                  <Zap className="w-4 h-4 text-yellow-400" /><span className="text-sm">{q.xp} XP</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}