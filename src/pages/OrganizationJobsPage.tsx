import { useParams, useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Briefcase,
  MapPin,
  Clock,
  Zap,
  Loader2,
  AlertCircle,
  Building2,
  Search,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useOrgJobsQuery } from "@/src/hooks/useJob";
import { useTranslations } from "@/src/i18n";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import api from "@/src/lib/axios";
import { unwrapApiData, parseApiError } from "@/src/lib/api-helpers";
import { useAppSelector } from "@/src/store";
import { toast } from "sonner";
import { cn } from "@/src/lib/utils";

export default function OrganizationJobsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const user = useAppSelector((s) => s.auth.user);
  const userId = user?.id;
  const t = useTranslations("Jobs");

  // ── Fetch org jobs using REAL org id from URL ─────────────────────────────
  const { data: jobs = [], isLoading, isError } = useOrgJobsQuery(id);

  // ── Already applied set ───────────────────────────────────────────────────
  const { data: appliedJobIds = new Set<number>() } = useQuery({
    queryKey: ["jobs", "myApplications", userId],
    queryFn: async () => {
      if (!userId) return [];
      const { data } = await api.get(`/JobApplication/by-user/${userId}`);
      return unwrapApiData<any[]>(data) ?? [];
    },
    enabled: !!userId,
    select: (list) =>
      new Set(
        Array.isArray(list)
          ? list.map((a: any) => Number(a?.jobId ?? a?.JobId ?? 0))
          : []
      ),
  });

  // ── Apply mutation ────────────────────────────────────────────────────────
  const applyMutation = useMutation({
    mutationFn: async (jobId: number) => {
      if (!userId) throw new Error(t("login_first"));
      const { data } = await api.post("/JobApplication", {
        jobId,
        userId: Number(userId),
      });
      return unwrapApiData(data);
    },
    onSuccess: () => {
      toast.success(t("application_sent"));
      queryClient.invalidateQueries({ queryKey: ["jobs", "myApplications"] });
    },
    onError: (err) => {
      toast.error(parseApiError(err, t("application_error")));
    },
  });

  return (
    <div className="max-w-4xl mx-auto py-8 space-y-8">
      {/* Back */}
      <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
        <Button
          variant="ghost"
          onClick={() => navigate(-1)}
          className="rounded-2xl font-bold text-muted-foreground hover:text-primary hover:bg-primary/5 -ml-2"
        >
          <ArrowLeft size={18} className="mr-2" />
          Back
        </Button>
      </motion.div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="aj-card p-8 flex items-center gap-5"
      >
        <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary font-black text-2xl shrink-0">
          <Building2 size={32} />
        </div>
        <div>
          <h1 className="text-3xl font-black leading-tight">Organization Jobs</h1>
          <p className="text-muted-foreground font-medium mt-1">
            All vacancies for organization #{id}
          </p>
        </div>
      </motion.div>

      {/* Loading */}
      {isLoading && (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <Loader2 className="w-12 h-12 text-primary animate-spin" />
          <p className="font-bold text-muted-foreground">Loading jobs...</p>
        </div>
      )}

      {/* Error */}
      {isError && (
        <div className="aj-card p-12 text-center space-y-4">
          <AlertCircle size={48} className="text-destructive mx-auto opacity-40" />
          <p className="font-black text-xl">Failed to load jobs</p>
          <p className="text-muted-foreground">Please try again later.</p>
        </div>
      )}

      {/* Empty */}
      {!isLoading && !isError && jobs.length === 0 && (
        <div className="aj-card p-20 text-center space-y-6">
          <Search size={48} className="text-muted-foreground/20 mx-auto" />
          <div className="space-y-2">
            <h3 className="text-xl font-black">No jobs for this organization</h3>
            <p className="text-muted-foreground font-medium">
              This organization currently has no open vacancies.
            </p>
          </div>
          <Button asChild className="rounded-2xl px-8 h-12 font-black">
            <Link to="/jobs">Browse all jobs</Link>
          </Button>
        </div>
      )}

      {/* Jobs list */}
      <AnimatePresence>
        {!isLoading &&
          jobs.map((job, idx) => {
            const alreadyApplied = appliedJobIds.has(job.id);
            return (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="aj-card overflow-hidden hover:shadow-2xl hover:shadow-primary/5 hover:border-primary/20 transition-all group"
              >
                <div className="p-8">
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex gap-5">
                      <div className="w-14 h-14 rounded-2xl bg-secondary/50 border border-border flex items-center justify-center font-black text-primary text-xl">
                        {(job.organizationName || job.companyName || "A")[0]}
                      </div>
                      <div className="space-y-1">
                        <Link to={`/jobs/${job.id}`}>
                          <h3 className="text-xl font-black text-foreground group-hover:text-primary transition-colors leading-tight">
                            {job.title}
                          </h3>
                        </Link>
                        <p className="text-primary font-bold">
                          {job.organizationName || job.companyName || t("company")}
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="text-muted-foreground line-clamp-2 text-sm leading-relaxed mb-6 font-medium">
                    {job.description || t("no_description")}
                  </p>

                  <div className="flex flex-wrap gap-3 mb-6">
                    {job.location && (
                      <span className="flex items-center gap-1.5 text-xs font-black bg-secondary/50 text-foreground/70 px-3 py-1.5 rounded-xl border border-border/50">
                        <MapPin size={13} className="text-primary" /> {job.location}
                      </span>
                    )}
                    {job.employmentType && (
                      <span className="flex items-center gap-1.5 text-xs font-black bg-secondary/50 text-foreground/70 px-3 py-1.5 rounded-xl border border-border/50">
                        <Clock size={13} className="text-primary" /> {job.employmentType}
                      </span>
                    )}
                    {job.experienceLevel && (
                      <span className="flex items-center gap-1.5 text-xs font-black bg-secondary/50 text-foreground/70 px-3 py-1.5 rounded-xl border border-border/50">
                        <Zap size={13} className="text-primary" /> {job.experienceLevel}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-end gap-3 pt-6 border-t border-border/60">
                    <Link to={`/jobs/${job.id}`}>
                      <Button variant="ghost" className="rounded-xl font-black text-primary hover:bg-primary/5">
                        {t("details")}
                      </Button>
                    </Link>
                    <Button
                      disabled={alreadyApplied || applyMutation.isPending}
                      onClick={() => applyMutation.mutate(job.id)}
                      className={cn(
                        "rounded-xl h-11 px-6 font-black transition-all",
                        alreadyApplied
                          ? "bg-secondary text-muted-foreground cursor-not-allowed"
                          : "bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 text-white"
                      )}
                    >
                      {alreadyApplied ? t("applied") : t("apply")}
                    </Button>
                  </div>
                </div>
              </motion.div>
            );
          })}
      </AnimatePresence>
    </div>
  );
}
