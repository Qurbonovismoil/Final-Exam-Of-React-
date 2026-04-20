"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useProfileUIStore } from "@/src/store/useProfileUIStore";
import { useAddEducationMutation, useUpdateEducationMutation, useEducationQuery } from "@/src/hooks/useProfileQueries";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";

const schema = z.object({
  institution: z.string().min(2, "Номи донишгоҳ ҳатмӣ аст"),
  degree: z.string().min(2, "Дараҷа ҳатмӣ аст"),
  startYear: z.coerce.number().min(1900, "Соли оғоз нодуруст аст"),
  endYear: z.coerce.number().optional().nullable(),
});

type FormValues = z.infer<typeof schema>;

export function EducationFormModal({ userId }: { userId: number }) {
  const { isEditEducationOpen, editingEducationId, setEditEducationOpen } = useProfileUIStore((s) => s);
  
  const addMutation = useAddEducationMutation();
  const updateMutation = useUpdateEducationMutation();
  const { data: educationList } = useEducationQuery(userId);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(schema) as any,
  });

  useEffect(() => {
    if (isEditEducationOpen) {
      if (editingEducationId && educationList) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const edu = educationList.find((e: any) => e.id === editingEducationId);
        if (edu) {
          reset({
            institution: edu.institution,
            degree: edu.degree,
            startYear: edu.startYear || new Date().getFullYear(),
            endYear: edu.endYear || null,
          });
        }
      } else {
        reset({ institution: "", degree: "", startYear: new Date().getFullYear(), endYear: null });
      }
    }
  }, [isEditEducationOpen, editingEducationId, educationList, reset]);

  if (!isEditEducationOpen) return null;

  const onSubmit = (data: FormValues) => {
    const payload = {
      userId,
      ...data,
      endYear: data.endYear ?? null
    };

    if (editingEducationId) {
      updateMutation.mutate({ id: editingEducationId, payload }, {
        onSuccess: () => setEditEducationOpen(false)
      });
    } else {
      addMutation.mutate(payload, {
        onSuccess: () => setEditEducationOpen(false)
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-6">
        <h2 className="text-xl font-bold mb-4">
          {editingEducationId ? "Таҳрири таҳсилот" : "Иловаи таҳсилот"}
        </h2>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Донишгоҳ / Муассиса</label>
            <input {...register("institution")} className="w-full p-2 border rounded-md" placeholder="Масалан: Донишгоҳи Миллӣ" />
            {errors.institution && <p className="text-red-500 text-xs mt-1">{errors.institution.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Дараҷа (Ихтисос)</label>
            <input {...register("degree")} className="w-full p-2 border rounded-md" placeholder="Масалан: Бакалавр, Технология" />
            {errors.degree && <p className="text-red-500 text-xs mt-1">{errors.degree.message}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Соли оғоз</label>
              <input type="number" {...register("startYear")} className="w-full p-2 border rounded-md" />
              {errors.startYear && <p className="text-red-500 text-xs mt-1">{errors.startYear.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Соли анҷом</label>
              <input type="number" {...register("endYear")} className="w-full p-2 border rounded-md" />
              <p className="text-xs text-gray-500 mt-1">Агар хонед, холӣ монед.</p>
              {errors.endYear && <p className="text-red-500 text-xs mt-1">{errors.endYear.message}</p>}
            </div>
          </div>

          <div className="flex justify-end gap-2 mt-6">
            <Button type="button" variant="outline" onClick={() => setEditEducationOpen(false)}>Бекор кардан</Button>
            <Button type="submit" disabled={addMutation.isPending || updateMutation.isPending} className="bg-emerald-600 hover:bg-emerald-700">
              Сабт кардан
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
