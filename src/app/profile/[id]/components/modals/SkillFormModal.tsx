"use client";

import { useState } from "react";
import { useProfileUIStore } from "@/src/store/useProfileUIStore";
import { useAddSkillMutation } from "@/src/hooks/useProfileQueries";
import { Button } from "@/components/ui/button";
import api from "@/src/lib/axios";

export function SkillFormModal({ userId }: { userId: number }) {
  const { isAddSkillOpen, setAddSkillOpen } = useProfileUIStore();
  const addMutation = useAddSkillMutation();
  
  const [query, setQuery] = useState("");
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [results, setResults] = useState<any[]>([]);

  if (!isAddSkillOpen) return null;

  const handleSearch = async (val: string) => {
    setQuery(val);
    if (val.length < 2) {
      setResults([]);
      return;
    }
    try {
      const { data } = await api.get(`/Skill/search?name=${val}`);
      setResults(data.items || data.data?.items || data || []);
    } catch {
      setResults([]);
    }
  };

  const handleSelect = (skillId: number) => {
    addMutation.mutate({ userId, skillId }, {
      onSuccess: () => setAddSkillOpen(false)
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-6">
        <h2 className="text-xl font-bold mb-4">Иловаи маҳорат</h2>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Ҷустуҷӯи маҳорат</label>
            <input 
              value={query}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full p-2 border rounded-md focus:ring focus:ring-emerald-200" 
              placeholder="Масалан: React.js" 
            />
          </div>

          <div className="max-h-60 overflow-y-auto border rounded-md">
            {results.length > 0 ? (
              <ul className="divide-y">
                {results.map((skill) => (
                  <li key={skill.id}>
                    <button 
                      onClick={() => handleSelect(skill.id)}
                      className="w-full text-left p-3 hover:bg-emerald-50 text-emerald-900 transition-colors"
                      disabled={addMutation.isPending}
                    >
                      {skill.name}
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              query.length >= 2 && <div className="p-4 text-center text-gray-500 text-sm">Маҳорат ёфт нашуд. (Дар оянда худатон илова кунед)</div>
            )}
          </div>

          <div className="flex justify-end gap-2 mt-6">
            <Button variant="outline" onClick={() => setAddSkillOpen(false)}>Бекор кардан</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
