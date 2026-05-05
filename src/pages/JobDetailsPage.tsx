import { useParams, useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  MapPin,
  Clock,
  Zap,
  DollarSign,
  Briefcase,
  Building2,
  CheckCircle2,
  Loader2,
  AlertCircle,
  CalendarDays,
  ExternalLink,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useJobDetailQuery } from "@/src/hooks/useJob";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import api from "@/src/lib/axios";
import { unwrapApiData, parseApiError } from "@/src/lib/api-helpers";
import { useAppSelector } from "@/src/store";
import { toast } from "sonner";
import { cn } from "@/src/lib/utils";
import { useTranslations } from "@/src/i18n";

export default function JobDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const user = useAppSelector((s) => s.auth.user);
  const userId = user?.id;
  const t = useTranslations("Jobs");

  // ── Fetch job details using REAL id from URL params ──────────────────────
  const { data: job, isLoading, isError, error } = useJobDetailQuery(id);

  // ── Check if already applied ─────────────────────────────────────────────
  const alreadyAppliedQuery = useQuery({
    queryKey: ["jobs", "myApplications", userId],
    queryFn: async () => {
      if (!userId) return [];
      const { data } = await api.get(`/JobApplication/by-user/${userId}`);
      return unwrapApiData<any[]>(data) ?? [];
    },
    enabled: !!userId,
    select: (list) =>
      Array.isArray(list)
        ? new Set(list.map((a: any) => Number(a?.jobId ?? a?.JobId ?? 0)))
        : new Set<number>(),
  });

  const alreadyApplied = alreadyAppliedQuery.data?.has(Number(id)) ?? false;

  // ── Apply mutation ───────────────────────────────────────────────────────
  const applyMutation = useMutation({
    mutationFn: async () => {
      if (!userId) throw new Error(t("login_first"));
      const { data } = await api.post("/JobApplication", {
        jobId: Number(id),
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

  // ── Loading state ─────────────────────────────────────────────────────────
  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto py-20 flex flex-col items-center justify-center gap-6 text-center">
        <Loader2 className="w-16 h-16 text-primary animate-spin" />
        <div className="space-y-2">
          <p className="text-xl font-black">Loading job details...</p>
          <p className="text-muted-foreground font-medium">Fetching vacancy #{id}</p>
        </div>
      </div>
    );
  }

  // ── Error state ───────────────────────────────────────────────────────────
  if (isError || !job || job.id === 0) {
    return (
      <div className="max-w-4xl mx-auto py-20 flex flex-col items-center justify-center gap-6 text-center">
        <div className="w-24 h-24 rounded-3xl bg-destructive/10 flex items-center justify-center">
          <AlertCircle className="w-12 h-12 text-destructive" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-black">Job Not Found</h2>
          <p className="text-muted-foreground font-medium max-w-xs mx-auto">
            {parseApiError(error, `Vacancy #${id} does not exist or has been removed.`)}
          </p>
        </div>
        <Button
          onClick={() => navigate("/jobs")}
          className="rounded-2xl px-8 h-12 font-black"
        >
          <ArrowLeft size={18} className="mr-2" />
          Back to Jobs
        </Button>
      </div>
    );
  }

  // ── Job details view ──────────────────────────────────────────────────────
  return (
    <div className="max-w-4xl mx-auto py-8 space-y-8">
      {/* Back button */}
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

      {/* Main card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="aj-card overflow-hidden"
      >
        {/* Header gradient */}
        <div className="h-32 bg-gradient-to-r from-primary/10 via-primary/5 to-accent/10 relative">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-background to-transparent" />
        </div>

        <div className="px-8 pb-8 -mt-12 relative">
          {/* Company icon + title */}
          <div className="flex flex-col sm:flex-row sm:items-end gap-5 mb-8">
            <div className="w-24 h-24 rounded-3xl bg-background border-4 border-background shadow-xl flex items-center justify-center font-black text-primary text-4xl shrink-0">
              {(job.organizationName || job.companyName || "?")[0].toUpperCase()}
            </div>
            <div className="pb-1 space-y-2">
              <h1 className="text-3xl md:text-4xl font-black leading-tight">{job.title}</h1>
              <div className="flex items-center gap-2 text-primary font-bold text-lg">
                <Building2 size={18} />
                <span>{job.organizationName || job.companyName || t("company")}</span>
                <CheckCircle2 size={16} />
              </div>
            </div>
          </div>

          {/* Tags row */}
          <div className="flex flex-wrap gap-3 mb-8">
            {job.location && (
              <div className="flex items-center gap-2 text-sm font-black bg-secondary/60 text-foreground/70 px-4 py-2 rounded-xl border border-border/50">
                <MapPin size={15} className="text-primary" />
                {job.location}
              </div>
            )}
            {job.employmentType && (
              <div className="flex items-center gap-2 text-sm font-black bg-secondary/60 text-foreground/70 px-4 py-2 rounded-xl border border-border/50">
                <Clock size={15} className="text-primary" />
                {job.employmentType}
              </div>
            )}
            {job.experienceLevel && (
              <div className="flex items-center gap-2 text-sm font-black bg-secondary/60 text-foreground/70 px-4 py-2 rounded-xl border border-border/50">
                <Zap size={15} className="text-primary" />
                {job.experienceLevel}
              </div>
            )}
            {job.salary && (
              <div className="flex items-center gap-2 text-sm font-black bg-primary/10 text-primary px-4 py-2 rounded-xl border border-primary/20">
                <DollarSign size={15} />
                {job.salary}
              </div>
            )}
            {job.createdAt && (
              <div className="flex items-center gap-2 text-sm font-bold bg-secondary/40 text-muted-foreground px-4 py-2 rounded-xl border border-border/30">
                <CalendarDays size={15} />
                {new Date(job.createdAt).toLocaleDateString()}
              </div>
            )}
          </div>

          {/* Description */}
          <div className="space-y-4 mb-10">
            <h2 className="text-xl font-black flex items-center gap-2">
              <Briefcase size={20} className="text-primary" />
              Job Description
            </h2>
            <div className="prose prose-sm max-w-none text-muted-foreground leading-relaxed font-medium whitespace-pre-wrap">
              {job.description || t("no_description")}
            </div>
          </div>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row items-center gap-4 pt-8 border-t border-border/60">
            <Button
              size="lg"
              disabled={alreadyApplied || applyMutation.isPending || !userId}
              onClick={() => applyMutation.mutate()}
              className={cn(
                "flex-1 rounded-2xl h-14 font-black text-lg transition-all",
                alreadyApplied
                  ? "bg-secondary text-muted-foreground cursor-not-allowed"
                  : "bg-primary hover:bg-primary/90 shadow-xl shadow-primary/20 text-white hover:scale-[1.02]"
              )}
            >
              {applyMutation.isPending ? (
                <Loader2 size={20} className="animate-spin mr-2" />
              ) : alreadyApplied ? (
                <><CheckCircle2 size={20} className="mr-2" /> {t("applied")}</>
              ) : (
                t("apply")
              )}
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="rounded-2xl h-14 px-8 font-black border-primary/20 text-primary hover:bg-primary/5"
              asChild
            >
              <Link to="/jobs">
                <ExternalLink size={18} className="mr-2" />
                All Jobs
              </Link>
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Organization jobs */}
      {job.id && <SkillGapAdvisor jobId={job.id} />}
      
      {job.organizationId && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="aj-card p-6"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-black">
              More from {job.organizationName || job.companyName}
            </h3>
            <Button
              variant="ghost"
              size="sm"
              className="font-bold text-primary hover:bg-primary/5 rounded-xl"
              asChild
            >
              {/* Uses REAL organizationId from API — never hardcoded */}
              <Link to={`/organization/${job.organizationId}/jobs`}>
                See all jobs →
              </Link>
            </Button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
