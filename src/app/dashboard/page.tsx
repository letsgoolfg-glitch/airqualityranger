"use client";
import Link from "next/link";
import { useUserStore } from "@/lib/store";
import { motion } from "framer-motion";
import { Trophy, Target, Star, Zap, Map, Award, Settings } from "lucide-react";

const navItems = [{ icon: Target, label: "Quests", href: "/quests" }, { icon: Trophy, label: "Leaderboard", href: "/leaderboard" }, { icon: Award, label: "Badges", href: "/profile" }, { icon: Map, label: "Rewards", href: "/rewards" }, { icon: Settings, label: "Settings", href: "/settings" }];

export default function Dashboard() {
  const { name, xp, level, badges, completedQuests } = useUserStore();
  const xpInLevel = xp % 500;
  const pct = Math.round((xpInLevel / 500) * 100);
  return (
    <div className="min-h-screen p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Welcome, {name} 🌬️</h1>
          <span className="px-4 py-1 bg-primary/20 text-primary rounded-full text-sm">Level {level}</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {[{ icon: Zap, label: "XP", value: xp, color: "text-yellow-400" }, { icon: Star, label: "Level", value: level, color: "text-primary" }, { icon: Trophy, label: "Quests", value: completedQuests.length, color: "text-green-400" }, { icon: Award, label: "Badges", value: badges.length, color: "text-purple-400" }].map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass p-4">
              <s.icon className={`w-6 h-6 ${s.color} mb-2`} /><div className="text-2xl font-bold">{s.value}</div><div className="text-gray-500 text-sm">{s.label}</div>
            </motion.div>
          ))}
        </div>
        <div className="glass p-6 mb-8">
          <h2 className="text-lg font-semibold mb-3">Level Progress</h2>
          <div className="w-full bg-dark-700 rounded-full h-4"><div className="h-4 rounded-full bg-gradient-to-r from-primary to-accent transition-all" style={{ width: `${pct}%` }}></div></div>
          <p className="text-sm text-gray-400 mt-2">{xpInLevel} / 500 XP</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {navItems.map((n, i) => (
            <Link key={i} href={n.href} className="glass p-4 hover:bg-white/10 transition text-center">
              <n.icon className="w-8 h-8 mx-auto mb-2 text-primary" /><div className="text-sm">{n.label}</div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}