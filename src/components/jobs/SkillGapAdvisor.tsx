import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/src/store";
import { fetchSkillGap } from "@/src/store/aiSlice";
import { motion } from "framer-motion";
import { Zap, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

export function SkillGapAdvisor({ jobId: propJobId }: { jobId?: number }) {
  const dispatch = useAppDispatch();
  const { skillGap, loading, error } = useAppSelector((state) => state.ai);
  const user = useAppSelector((state) => state.auth.user);
  const userId = user?.id;

  // Use either the passed jobId or a default (but never hardcoded 123)
  const jobId = propJobId;

  useEffect(() => {
    if (userId && jobId) {
      dispatch(fetchSkillGap({ userId: Number(userId), jobId: Number(jobId) }));
    }
  }, [dispatch, userId, jobId]);

  if (loading) {
    return (
      <div className="aj-card p-6 flex flex-col items-center justify-center gap-3 bg-primary/5 border-primary/20">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
        <p className="text-xs font-bold text-primary animate-pulse">Analyzing skill gap...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="aj-card p-6 bg-destructive/5 border-destructive/20">
        <div className="flex items-center gap-2 text-destructive mb-2">
          <AlertCircle size={18} />
          <h3 className="font-black text-sm">Analysis Error</h3>
        </div>
        <p className="text-xs text-muted-foreground">{error}</p>
      </div>
    );
  }

  if (!skillGap) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="aj-card overflow-hidden border-primary/20"
    >
      <div className="p-4 bg-primary/10 border-b border-primary/10 flex items-center gap-2">
        <Zap size={18} className="text-primary fill-primary" />
        <h3 className="font-black text-foreground text-sm uppercase tracking-tight">AI Skill Gap Analysis</h3>
      </div>
      
      <div className="p-5 space-y-6">
        {/* Matching Skills */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-black text-muted-foreground uppercase tracking-wider">Matching Skills</h4>
            <span className="text-[10px] font-bold px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded-full">
              {skillGap.matchingSkills.length} Found
            </span>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {skillGap.matchingSkills.length > 0 ? (
              skillGap.matchingSkills.map((skill) => (
                <div key={skill} className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 border border-emerald-100 rounded-lg text-emerald-700 text-[11px] font-bold">
                  <CheckCircle2 size={12} />
                  {skill}
                </div>
              ))
            ) : (
              <p className="text-xs text-muted-foreground italic py-2">No matching skills found</p>
            )}
          </div>
        </div>

        {/* Missing Skills */}
        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-black text-muted-foreground uppercase tracking-wider">Missing Skills</h4>
            <span className="text-[10px] font-bold px-2 py-0.5 bg-amber-100 text-amber-700 rounded-full">
              {skillGap.missingSkills.length} Needed
            </span>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {skillGap.missingSkills.length > 0 ? (
              skillGap.missingSkills.map((skill) => (
                <div key={skill} className="flex items-center gap-1.5 px-2.5 py-1 bg-amber-50 border border-amber-100 rounded-lg text-amber-700 text-[11px] font-bold">
                  <AlertCircle size={12} />
                  {skill}
                </div>
              ))
            ) : (
              <p className="text-xs text-muted-foreground italic py-2">No missing skills found</p>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
