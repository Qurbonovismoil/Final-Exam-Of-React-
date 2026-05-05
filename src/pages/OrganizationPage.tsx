import { motion } from "framer-motion";
import { Building2, Search, MapPin, Users, Globe, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import api from "@/src/lib/axios";
import { unwrapApiData } from "@/src/lib/api-helpers";
import { useOrgJobsQuery } from "@/src/hooks/useJob";

export default function OrganizationPage() {
  const { data: organizations, isLoading } = useQuery({
    queryKey: ["organizations", "all"],
    queryFn: async () => {
      const { data } = await api.get("/Organization");
      return unwrapApiData<any[]>(data) || [];
    }
  });

  return (
    <div className="max-w-7xl mx-auto py-10 space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <h1 className="text-4xl md:text-5xl font-black tracking-tight">Companies</h1>
          <p className="text-muted-foreground text-lg font-medium">Discover top organizations and their opportunities.</p>
        </div>
        <div className="w-full md:w-96 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
          <Input 
            placeholder="Search companies..." 
            className="pl-12 h-14 rounded-2xl border-border/50 bg-card shadow-sm text-lg font-medium"
          />
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="aj-card h-64 animate-pulse bg-muted/50" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {organizations?.map((org: any, i: number) => (
            <motion.div
              key={org.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="aj-card group hover:border-primary/20 transition-all overflow-hidden"
            >
              <div className="h-24 bg-gradient-to-r from-primary/5 to-accent/5 relative">
                <div className="absolute -bottom-10 left-6">
                  <div className="w-20 h-20 rounded-2xl bg-white dark:bg-card border-4 border-background shadow-lg flex items-center justify-center text-primary font-black text-2xl group-hover:scale-105 transition-transform duration-300">
                    {org.name?.[0] || "O"}
                  </div>
                </div>
              </div>
              <div className="pt-14 px-6 pb-6 space-y-4">
                <div>
                  <h3 className="text-xl font-black group-hover:text-primary transition-colors">{org.name}</h3>
                  <p className="text-sm font-bold text-primary flex items-center gap-1">
                    {org.industry || "Technology"} • <Users size={14} className="ml-1" /> 50-200
                  </p>
                </div>
                <p className="text-muted-foreground text-sm line-clamp-2 font-medium">
                  {org.description || "Leading organization focused on innovation and excellence in their field."}
                </p>
                <div className="flex items-center gap-4 pt-2 text-xs font-bold text-muted-foreground">
                  <span className="flex items-center gap-1.5"><MapPin size={14} /> {org.location || "Dushanbe"}</span>
                  <span className="flex items-center gap-1.5"><Globe size={14} /> Website</span>
                </div>
                <div className="pt-4 flex items-center gap-3">
                  <Button className="flex-1 rounded-xl font-black bg-primary/10 text-primary hover:bg-primary/20 border-none">
                    View Profile
                  </Button>
                  {/* Uses real org.id from API — never hardcoded */}
                  <Button variant="outline" className="rounded-xl font-black border-border/50" asChild>
                    <Link to={`/organization/${org.id}/jobs`}>
                      <Briefcase size={16} className="mr-2" /> Jobs
                    </Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
