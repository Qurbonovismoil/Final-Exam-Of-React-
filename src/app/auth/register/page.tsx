"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function RegisterPage() {
  const [role, setRole] = useState<"Candidate" | "Organization">("Candidate");

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl text-center">Сабт шудан</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-2">
            {(["Candidate", "Organization"] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRole(r)}
                className={`py-2 rounded-lg border-2 font-medium transition-all text-sm
                  ${
                    role === r
                      ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                      : "border-gray-200 text-gray-500"
                  }`}
              >
                {r === "Candidate" ? "👤 Кандидат" : "🏢 Ташкилот"}
              </button>
            ))}
          </div>

          <div className="space-y-1">
            <Label>Номи пурра</Label>
            <Input placeholder="Ном Насаб" />
          </div>

          <div className="space-y-1">
            <Label>Email</Label>
            <Input type="email" placeholder="example@mail.com" />
          </div>

          <div className="space-y-1">
            <Label>Рақами телефон</Label>
            <Input placeholder="+992 XX XXX XXXX" />
          </div>

          <div className="space-y-1">
            <Label>Пароль</Label>
            <Input type="password" placeholder="••••••••" />
          </div>

          <Button className="w-full bg-emerald-600 hover:bg-emerald-700">
            Сабт шудан
          </Button>

          <p className="text-center text-sm text-gray-500">
            Аллакай аккаунт дорӣ?{" "}
            <a href="/login" className="text-emerald-600 hover:underline">
              Даромадан
            </a>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
