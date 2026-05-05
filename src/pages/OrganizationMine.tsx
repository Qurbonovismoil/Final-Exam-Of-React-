import { motion } from "framer-motion";
import { Building2, Users, Briefcase, MapPin, Globe, Mail, Phone, Edit3, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTranslations } from "@/src/i18n";

export default function OrganizationMine() {
  const t = useTranslations("Organization");

  // Mock data for the organization profile
  const org = {
    name: "AI-JOB Technologies",
    industry: "Human Resources / AI",
    location: "Dushanbe, Tajikistan",
    website: "www.aijob.tj",
    email: "contact@aijob.tj",
    phone: "+992 90 000 0000",
    description: "AI-JOB is a leading professional network platform dedicated to revolutionizing the job market through artificial intelligence and smart matching algorithms.",
    employees: "50-200",
    activeJobs: 12,
    followers: 1240
  };

  return (
    <div className="max-w-6xl mx-auto py-10 px-6 space-y-10 animate-in fade-in duration-500">
      {/* Hero Header */}
      <div className="aj-card overflow-hidden border-none shadow-2xl relative">
        <div className="h-48 bg-gradient-to-r from-primary to-accent relative">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
          <div className="absolute -bottom-16 left-10">
            <div className="w-32 h-32 rounded-[2rem] bg-white dark:bg-card border-8 border-background shadow-2xl flex items-center justify-center text-primary font-black text-4xl">
              {org.name[0]}
            </div>
          </div>
        </div>
        <div className="pt-20 px-10 pb-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div className="space-y-2">
            <h1 className="text-4xl font-black tracking-tight">{org.name}</h1>
            <div className="flex flex-wrap items-center gap-4 text-muted-foreground font-bold text-sm">
              <span className="flex items-center gap-1.5"><Building2 size={16} /> {org.industry}</span>
              <span className="flex items-center gap-1.5"><MapPin size={16} /> {org.location}</span>
            </div>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="rounded-2xl font-black border-border/50">
              <Edit3 size={18} className="mr-2" /> Edit Profile
            </Button>
            <Button className="rounded-2xl font-black bg-primary shadow-lg shadow-primary/20 hover:scale-105 transition-transform">
              <Plus size={18} className="mr-2" /> Post a Job
            </Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-10">
          {/* About Section */}
          <section className="aj-card p-8 space-y-6">
            <h2 className="text-2xl font-black flex items-center gap-3">
              <span className="w-2 h-8 bg-primary rounded-full" />
              About Organization
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed font-medium">
              {org.description}
            </p>
          </section>

          {/* Contact Details */}
          <section className="aj-card p-8 space-y-6">
            <h2 className="text-2xl font-black flex items-center gap-3">
              <span className="w-2 h-8 bg-primary rounded-full" />
              Contact Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-muted/30 group hover:bg-primary/5 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <Globe size={24} />
                </div>
                <div>
                  <p className="text-xs font-black text-muted-foreground uppercase">Website</p>
                  <p className="font-bold">{org.website}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-muted/30 group hover:bg-primary/5 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-xs font-black text-muted-foreground uppercase">Email</p>
                  <p className="font-bold">{org.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-muted/30 group hover:bg-primary/5 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-xs font-black text-muted-foreground uppercase">Phone</p>
                  <p className="font-bold">{org.phone}</p>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Sidebar Stats */}
        <aside className="space-y-8">
          <div className="aj-card p-8 space-y-8 bg-gradient-to-br from-slate-900 to-slate-800 text-white border-none shadow-2xl">
            <h3 className="text-xl font-black">Company Metrics</h3>
            <div className="space-y-6">
              <div className="flex justify-between items-center group">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-primary">
                    <Users size={20} />
                  </div>
                  <span className="font-bold text-white/60">Employees</span>
                </div>
                <span className="text-xl font-black">{org.employees}</span>
              </div>
              <div className="flex justify-between items-center group">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-primary">
                    <Briefcase size={20} />
                  </div>
                  <span className="font-bold text-white/60">Active Jobs</span>
                </div>
                <span className="text-xl font-black">{org.activeJobs}</span>
              </div>
              <div className="flex justify-between items-center group">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-primary">
                    <Users size={20} />
                  </div>
                  <span className="font-bold text-white/60">Followers</span>
                </div>
                <span className="text-xl font-black">{org.followers.toLocaleString()}</span>
              </div>
            </div>
            <Button className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 text-white font-black shadow-lg shadow-primary/20">
              View Analytics
            </Button>
          </div>

          <div className="aj-card p-6 border-dashed border-2 flex flex-col items-center justify-center text-center space-y-4 py-12">
            <div className="w-16 h-16 rounded-full bg-primary/5 flex items-center justify-center text-primary">
              <Plus size={32} />
            </div>
            <div className="space-y-1">
              <p className="font-black">Add New Feature</p>
              <p className="text-xs text-muted-foreground">Customize your organization dashboard.</p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
