import { create } from "zustand";
import { persist } from "zustand/middleware";

interface Quest { id: string; title: string; xp: number; difficulty: string; desc: string; category: string; completed: boolean; }
interface UserState {
  name: string; xp: number; level: number; badges: string[]; completedQuests: string[];
  completeQuest: (id: string, xp: number) => void; setName: (n: string) => void;
}

export const useUserStore = create<UserState>()(persist((set) => ({
  name: "Ranger", xp: 0, level: 1, badges: [], completedQuests: [],
  completeQuest: (id, xp) => set((s) => {
    const nxp = s.xp + xp;
    const nl = Math.floor(nxp / 500) + 1;
    const nb = nl > s.level ? [...s.badges, `Level ${nl} Badge`] : s.badges;
    return { xp: nxp, level: nl, badges: nb, completedQuests: [...s.completedQuests, id] };
  }),
  setName: (n) => set({ name: n }),
}), { name: "airqualityranger-user-store" }));

export const QUESTS: Quest[] = [{"id": "first-reading", "title": "First Reading", "xp": 100, "difficulty": "Easy", "desc": "Log your first AQI reading", "category": "monitoring", "completed": false}, {"id": "sensor-network", "title": "Sensor Deployer", "xp": 300, "difficulty": "Medium", "desc": "Set up 3 AQI sensors", "category": "hardware", "completed": false}, {"id": "clean-air-day", "title": "Clean Air Champion", "xp": 200, "difficulty": "Easy", "desc": "Maintain good AQI for a week", "category": "advocacy", "completed": false}, {"id": "pollution-alert", "title": "Pollution Watchdog", "xp": 400, "difficulty": "Hard", "desc": "Document & report pollution source", "category": "reporting", "completed": false}, {"id": "health-impact", "title": "Health Guardian", "xp": 250, "difficulty": "Medium", "desc": "Track health correlation with AQI", "category": "health", "completed": false}];