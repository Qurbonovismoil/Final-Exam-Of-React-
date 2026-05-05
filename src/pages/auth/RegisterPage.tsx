import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useRegisterMutation } from "@/src/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "@/src/i18n";
import {
  User,
  Mail,
  Lock,
  Phone,
  ArrowRight,
  ShieldCheck,
  Zap,
  TrendingUp,
  Building2,
  CheckCircle2,
} from "lucide-react";

export default function RegisterPage() {
  const [role, setRole] = useState<"Candidate" | "Organization">("Candidate");
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    fullName: "",
    phoneNumber: "",
  });
  const t = useTranslations("Auth");
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const registerMutation = useRegisterMutation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    registerMutation.mutate(
      { ...formData, role },
      {
        onSuccess: () => {
          toast.success(t("account_created"));
          navigate("/auth/login");
        },
        onError: (error: any) => {
          if (error?.response?.status === 409) {
            toast.error("User already exists");
          } else {
            const message = error?.response?.data?.message || t("register_error");
            toast.error(message);
          }
        },
      }
    );
  };

  return (
    <div className="fixed inset-0 flex bg-background overflow-hidden z-[60]">
      {/* Left Panel: Stats & Trust - Hidden on mobile */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-slate-900 items-center justify-center p-12 overflow-hidden">
        {/* Abstract Background */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary via-slate-900 to-slate-900" />
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
        </div>

        <div className="relative z-10 max-w-lg text-white space-y-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-3"
          >
            <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center shadow-2xl shadow-primary/40">
              <span className="text-white font-black text-2xl">A</span>
            </div>
            <span className="text-3xl font-bold tracking-tight">AI-JOB</span>
          </motion.div>

          <div className="space-y-6">
            <motion.h1
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-6xl font-extrabold leading-tight tracking-tighter"
            >
              {t("join_and_grow_1")} <br />
              <span className="text-primary italic">{t("join_and_grow_2")}</span>
            </motion.h1>

            <div className="space-y-4 pt-4">
              {[
                { icon: ShieldCheck, text: t("data_safety") },
                { icon: Zap, text: t("thousands_new_vacancies") },
                { icon: TrendingUp, text: t("personal_ai_recommendations") },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * i }}
                  className="flex items-center gap-4 group"
                >
                  <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-primary/20 group-hover:border-primary/30 transition-all">
                    <item.icon className="text-primary" size={20} />
                  </div>
                  <span className="text-lg font-medium text-slate-300">
                    {item.text}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="p-6 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl relative"
          >
            <div className="absolute -top-4 -left-4 w-12 h-12 bg-primary/20 rounded-full blur-xl" />
            <p className="text-slate-400 italic text-sm leading-relaxed">
              {t("testimonial_text")}
            </p>
            <div className="mt-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-slate-700" />
              <div>
                <p className="text-sm font-bold">Faridun Z.</p>
                <p className="text-xs text-slate-500">Frontend Developer</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right Panel: Register Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 bg-background relative overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-md space-y-8 py-10"
        >
          <div className="text-center lg:text-left space-y-2">
            <h2 className="text-3xl font-bold font-heading">{t("create_account")}</h2>
            <p className="text-muted-foreground text-sm">
              {t("enter_info_to_start")}
            </p>
          </div>

          {/* Role Switcher */}
          <div className="flex p-1.5 bg-muted rounded-2xl gap-2">
            <button
              onClick={() => setRole("Candidate")}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all ${
                role === "Candidate"
                  ? "bg-white dark:bg-card shadow-sm text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <User size={18} /> {t("candidate")}
            </button>
            <button
              onClick={() => setRole("Organization")}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all ${
                role === "Organization"
                  ? "bg-white dark:bg-card shadow-sm text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Building2 size={18} /> {t("organization")}
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="fullName">{t("full_name")}</Label>
                <div className="relative group">
                  <User className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground transition-colors group-focus-within:text-primary" />
                  <Input
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder={t("full_name_placeholder")}
                    autoComplete="name"
                    className="pl-10 h-11 rounded-xl"
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="phoneNumber">{t("phone")}</Label>
                <div className="relative group">
                  <Phone className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground transition-colors group-focus-within:text-primary" />
                  <Input
                    id="phoneNumber"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    placeholder={t("phone_placeholder")}
                    autoComplete="tel"
                    className="pl-10 h-11 rounded-xl"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">{t("email")}</Label>
              <div className="relative group">
                <Mail className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground transition-colors group-focus-within:text-primary" />
                <Input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder={t("email_placeholder")}
                  autoComplete="email"
                  className="pl-10 h-11 rounded-xl"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">{t("password")}</Label>
              <div className="relative group">
                <Lock className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground transition-colors group-focus-within:text-primary" />
                <Input
                  id="password"
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder={t("password_placeholder")}
                  autoComplete="new-password"
                  className="pl-10 h-11 rounded-xl"
                  required
                />
              </div>
            </div>

            <div className="pt-2">
              <Button
                type="submit"
                className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-xl shadow-lg shadow-primary/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
                disabled={registerMutation.isPending}
              >
                {registerMutation.isPending ? (
                  <div className="flex items-center gap-2">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 1,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full"
                    />
                    {t("registering")}
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    {t("register")} <ArrowRight size={18} />
                  </div>
                )}
              </Button>
            </div>
          </form>

          <p className="text-center text-sm text-muted-foreground pt-4 border-t border-border/50">
            {t("already_have_account")}{" "}
            <Link
              to="/auth/login"
              className="text-primary font-bold hover:underline underline-offset-4"
            >
              {t("login")}
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
