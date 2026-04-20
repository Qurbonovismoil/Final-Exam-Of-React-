"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useProfileUIStore } from "@/src/store/useProfileUIStore";
import {
  useUpdateProfileMutation,
  useAddProfileMutation,
  useProfileQuery,
} from "@/src/hooks/useProfileQueries";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";

const schema = z.object({
  firstName: z.string().min(2, "Ном ҳатмӣ аст"),
  lastName: z.string().min(2, "Насаб ҳатмӣ аст"),
  headline: z.string().optional(),
  location: z.string().optional(),
  about: z.string().optional(),
  photoUrl: z.string().optional(),
  backgroundPhotoUrl: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

export function EditBasicProfileModal({
  userId,
  profileId,
}: {
  userId: number;
  profileId?: number;
}) {
  const { isEditBasicOpen, setEditBasicOpen } = useProfileUIStore((s) => s);

  const addMutation = useAddProfileMutation();
  const updateMutation = useUpdateProfileMutation();
  const { data: profile } = useProfileQuery(userId);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  useEffect(() => {
    if (isEditBasicOpen && profile) {
      reset({
        firstName: profile.firstName || "",
        lastName: profile.lastName || "",
        headline: profile.headline || "",
        location: profile.location || "",
        about: profile.about || "",
        photoUrl: profile.photoUrl || "",
        backgroundPhotoUrl: profile.backgroundPhotoUrl || "",
      });
    }
  }, [isEditBasicOpen, profile, reset]);

  if (!isEditBasicOpen) return null;

  const onSubmit = (data: FormValues) => {
    if (profileId) {
      updateMutation.mutate(
        { id: profileId, payload: { ...data, id: profileId, userId } },
        { onSuccess: () => setEditBasicOpen(false) },
      );
    } else {
      addMutation.mutate(
        { ...data, userId },
        { onSuccess: () => setEditBasicOpen(false) },
      );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-6">
        <h2 className="text-xl font-bold mb-4">Таҳрири маълумоти асосӣ</h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Ном</label>
              <input
                {...register("firstName")}
                className="w-full p-2 border rounded-md"
              />
              {errors.firstName && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.firstName.message}
                </p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Насаб</label>
              <input
                {...register("lastName")}
                className="w-full p-2 border rounded-md"
              />
              {errors.lastName && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.lastName.message}
                </p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Сарлавҳа (Headline)</label>
            <input {...register("headline")} className="w-full p-2 border rounded-md" placeholder="Масалан: Backend Developer" />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Макони зист (Location)</label>
            <input {...register("location")} className="w-full p-2 border rounded-md" placeholder="Душанбе, Тоҷикистон" />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Дар бораи ман</label>
            <textarea
              {...register("about")}
              rows={4}
              className="w-full p-2 border rounded-md"
              placeholder="Ман барномасозам..."
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">URL-и Аватар</label>
              <input {...register("photoUrl")} className="w-full p-2 border rounded-md" placeholder="Тасвири профил (худкор ё URL)" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">URL-и Пасманзар</label>
              <input {...register("backgroundPhotoUrl")} className="w-full p-2 border rounded-md" placeholder="Тасвири пушти профил" />
            </div>
          </div>

          <div className="flex justify-end gap-2 mt-6">
            <Button
              type="button"
              variant="outline"
              onClick={() => setEditBasicOpen(false)}
            >
              Бекор кардан
            </Button>
            <Button
              type="submit"
              disabled={updateMutation.isPending || addMutation.isPending}
              className="bg-emerald-600 hover:bg-emerald-700"
            >
              Сабт кардан
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
