"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useProfileUIStore } from "@/src/store/useProfileUIStore";
import { useAddExperienceMutation, useUpdateExperienceMutation, useExperienceQuery } from "@/src/hooks/useProfileQueries";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";

const schema = z.object({
  companyName: z.string().min(2, "Номи ширкат ҳатмӣ аст"),
  position: z.string().min(2, "Вазифа ҳатмӣ аст"),
  startDate: z.string().refine((val) => !isNaN(Date.parse(val)), "Санаи оғоз нодуруст аст"),
  endDate: z.string().optional().refine((val) => !val || !isNaN(Date.parse(val)), "Санаи анҷом нодуруст аст"),
});

type FormValues = z.infer<typeof schema>;

export function ExperienceFormModal({ userId }: { userId: number }) {
  const { isEditExperienceOpen, editingExperienceId, setEditExperienceOpen } = useProfileUIStore((s) => s);
  
  const addMutation = useAddExperienceMutation();
  const updateMutation = useUpdateExperienceMutation();
  const { data: experiences } = useExperienceQuery(userId);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  useEffect(() => {
    if (isEditExperienceOpen) {
      if (editingExperienceId && experiences) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const exp = experiences.find((e: any) => e.id === editingExperienceId);
        if (exp) {
          reset({
            companyName: exp.companyName,
            position: exp.position,
            startDate: exp.startDate ? new Date(exp.startDate).toISOString().split('T')[0] : "",
            endDate: exp.endDate ? new Date(exp.endDate).toISOString().split('T')[0] : "",
          });
        }
      } else {
        reset({ companyName: "", position: "", startDate: "", endDate: "" });
      }
    }
  }, [isEditExperienceOpen, editingExperienceId, experiences, reset]);

  if (!isEditExperienceOpen) return null;

  const onSubmit = (data: FormValues) => {
    const payload = {
      userId,
      companyName: data.companyName,
      position: data.position,
      startDate: new Date(data.startDate).toISOString(),
      endDate: data.endDate ? new Date(data.endDate).toISOString() : null
    };

    if (editingExperienceId) {
      updateMutation.mutate({ id: editingExperienceId, payload }, {
        onSuccess: () => setEditExperienceOpen(false)
      });
    } else {
      addMutation.mutate(payload, {
        onSuccess: () => setEditExperienceOpen(false)
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-6">
        <h2 className="text-xl font-bold mb-4">
          {editingExperienceId ? "Таҳрири таҷриба" : "Иловаи таҷриба"}
        </h2>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Вазифа</label>
            <input {...register("position")} className="w-full p-2 border rounded-md" placeholder="Масалан: Backend Developer" />
            {errors.position && <p className="text-red-500 text-xs mt-1">{errors.position.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Номи ширкат</label>
            <input {...register("companyName")} className="w-full p-2 border rounded-md" placeholder="Масалан: TechSomon" />
            {errors.companyName && <p className="text-red-500 text-xs mt-1">{errors.companyName.message}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Санаи оғоз</label>
              <input type="date" {...register("startDate")} className="w-full p-2 border rounded-md" />
              {errors.startDate && <p className="text-red-500 text-xs mt-1">{errors.startDate.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Санаи анҷом</label>
              <input type="date" {...register("endDate")} className="w-full p-2 border rounded-md" />
              <p className="text-xs text-gray-500 mt-1">Агар то ҳол кор кунед, холӣ монед.</p>
              {errors.endDate && <p className="text-red-500 text-xs mt-1">{errors.endDate.message}</p>}
            </div>
          </div>

          <div className="flex justify-end gap-2 mt-6">
            <Button type="button" variant="outline" onClick={() => setEditExperienceOpen(false)}>Бекор кардан</Button>
            <Button type="submit" disabled={addMutation.isPending || updateMutation.isPending} className="bg-emerald-600 hover:bg-emerald-700">
              Сабт кардан
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
