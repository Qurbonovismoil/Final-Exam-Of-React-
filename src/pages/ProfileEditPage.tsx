import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  User, 
  MapPin, 
  Globe, 
  Phone, 
  Briefcase, 
  Camera, 
  Loader2, 
  Save, 
  ArrowLeft,
  Image as ImageIcon,
  CheckCircle2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useAppSelector } from "@/src/store";
import { useProfileQuery, useAddProfileMutation, useUpdateProfileMutation } from "@/src/hooks/useProfileQueries";
import { toast } from "sonner";
import { useTranslations } from "@/src/i18n";

export default function ProfileEditPage() {
  const navigate = useNavigate();
  const t = useTranslations("Profile");
  const user = useAppSelector((s) => s.auth.user);
  const userId = user?.id;

  // ── Form State ─────────────────────────────────────────────────────────────
  const [formData, setFormData] = useState({
    headline: "",
    bio: "",
    location: "",
    website: "",
    phone: "",
    avatarUrl: "",
    bannerUrl: "",
    openToWork: true,
  });

  const [files, setFiles] = useState<{ avatar: File | null; banner: File | null }>({
    avatar: null,
    banner: null,
  });

  const [previews, setPreviews] = useState({
    avatar: "",
    banner: "",
  });

  // ── Fetch Profile ──────────────────────────────────────────────────────────
  const { data: profile, isLoading: isFetching } = useProfileQuery(userId);
  const addProfileMutation = useAddProfileMutation();
  const updateProfileMutation = useUpdateProfileMutation();

  useEffect(() => {
    if (profile) {
      setFormData({
        headline: profile.headline || "",
        bio: profile.bio || profile.about || "",
        location: profile.location || "",
        website: profile.website || "",
        phone: profile.phone || profile.phoneNumber || "",
        avatarUrl: profile.avatarUrl || profile.photoUrl || profile.imageUrl || "",
        bannerUrl: profile.bannerUrl || "",
        openToWork: profile.openToWork ?? true,
      });
      setPreviews({
        avatar: profile.avatarUrl || profile.photoUrl || profile.imageUrl || "",
        banner: profile.bannerUrl || "",
      });
    }
  }, [profile]);

  // ── Image Handling ─────────────────────────────────────────────────────────
  const avatarInputRef = useRef<HTMLInputElement>(null);
  const bannerInputRef = useRef<HTMLInputElement>(null);

  const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'avatar' | 'banner') => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check file size
    if (file.size > MAX_FILE_SIZE) {
      toast.error(`File is too large. Max size is 2MB. Your file is ${(file.size / (1024 * 1024)).toFixed(2)}MB.`);
      e.target.value = ""; // Reset input
      return;
    }

    setFiles(prev => ({ ...prev, [type]: file }));

    // Preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreviews(p => ({ ...p, [type]: reader.result as string }));
    };
    reader.readAsDataURL(file);
  };

  // ── Submit ─────────────────────────────────────────────────────────────────
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userId) {
      toast.error("User not authenticated");
      return;
    }

    // Create FormData
    const formDataObj = new FormData();
    formDataObj.append("userId", String(userId));
    formDataObj.append("headline", formData.headline);
    formDataObj.append("bio", formData.bio);
    formDataObj.append("location", formData.location);
    formDataObj.append("website", formData.website);
    formDataObj.append("phone", formData.phone);
    formDataObj.append("openToWork", String(formData.openToWork));

    // Append files if selected
    if (files.avatar) {
      // Use 'image' as requested for avatar
      formDataObj.append("image", files.avatar);
    }
    if (files.banner) {
      formDataObj.append("banner", files.banner);
    }

    try {
      if (profile?.id) {
        // Update existing
        await updateProfileMutation.mutateAsync({
          id: profile.id,
          payload: formDataObj
        });
        toast.success("Profile updated successfully!");
      } else {
        // Create new
        await addProfileMutation.mutateAsync(formDataObj);
        toast.success("Profile created successfully!");
      }
      navigate(`/profile/${userId}`);
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to save profile");
    }
  };

  if (isFetching) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] gap-4">
        <Loader2 className="w-12 h-12 text-primary animate-spin" />
        <p className="text-muted-foreground font-black animate-pulse uppercase tracking-widest text-xs">Loading Profile Settings...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-10 px-4 space-y-10">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => navigate(-1)}
            className="rounded-xl hover:bg-primary/5 text-muted-foreground hover:text-primary"
          >
            <ArrowLeft size={20} />
          </Button>
          <div>
            <h1 className="text-3xl font-black tracking-tight leading-none">Edit Profile</h1>
            <p className="text-muted-foreground text-sm font-medium mt-2">Manage your professional presence and visibility.</p>
          </div>
        </div>
        <Button 
          onClick={handleSubmit} 
          disabled={addProfileMutation.isPending || updateProfileMutation.isPending}
          className="rounded-2xl px-8 h-12 font-black shadow-lg shadow-primary/20 bg-primary hover:scale-[1.02] transition-all"
        >
          {addProfileMutation.isPending || updateProfileMutation.isPending ? (
            <Loader2 className="mr-2 animate-spin" size={18} />
          ) : (
            <Save className="mr-2" size={18} />
          )}
          Save Changes
        </Button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8 pb-20">
        {/* Banner and Avatar Upload */}
        <div className="aj-card overflow-hidden">
          <div className="h-48 bg-slate-100 dark:bg-slate-800 relative group cursor-pointer overflow-hidden" onClick={() => bannerInputRef.current?.click()}>
            {previews.banner ? (
              <img src={previews.banner} className="w-full h-full object-cover" alt="Banner" />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-muted-foreground/50">
                <ImageIcon size={40} />
                <span className="text-xs font-bold uppercase tracking-widest">Click to upload banner</span>
              </div>
            )}
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <Camera className="text-white" size={32} />
            </div>
            <input 
              type="file" 
              ref={bannerInputRef} 
              className="hidden" 
              accept="image/*" 
              onChange={(e) => handleImageChange(e, 'banner')} 
            />
          </div>

          <div className="px-8 pb-8 -mt-16 relative">
            <div 
              className="w-32 h-32 rounded-3xl bg-background border-4 border-background shadow-2xl overflow-hidden group cursor-pointer relative flex items-center justify-center"
              onClick={() => avatarInputRef.current?.click()}
            >
              {previews.avatar ? (
                <img src={previews.avatar} className="w-full h-full object-cover" alt="Avatar" />
              ) : (
                <div className="w-full h-full bg-slate-100 flex items-center justify-center text-muted-foreground">
                  <User size={48} />
                </div>
              )}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Camera className="text-white" size={24} />
              </div>
              <input 
                type="file" 
                ref={avatarInputRef} 
                className="hidden" 
                accept="image/*" 
                onChange={(e) => handleImageChange(e, 'avatar')} 
              />
            </div>
          </div>
        </div>

        {/* Basic Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="aj-card p-8 space-y-6 md:col-span-2">
            <h3 className="text-xl font-black border-b border-border/50 pb-4">Professional Information</h3>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Headline</Label>
                <Input 
                  placeholder="e.g. Senior Software Engineer at Tech Co" 
                  value={formData.headline}
                  onChange={(e) => setFormData({ ...formData, headline: e.target.value })}
                  className="rounded-xl h-12 border-border/50 bg-slate-50/50 font-medium"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">About / Bio</Label>
                <Textarea 
                  placeholder="Tell people about yourself..." 
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  className="rounded-xl min-h-[120px] border-border/50 bg-slate-50/50 font-medium resize-none"
                />
              </div>
            </div>
          </div>

          <div className="aj-card p-8 space-y-6">
            <h3 className="text-xl font-black border-b border-border/50 pb-4">Contact & Location</h3>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                  <MapPin size={14} /> Location
                </Label>
                <Input 
                  placeholder="e.g. Dushanbe, Tajikistan" 
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="rounded-xl h-12 border-border/50 bg-slate-50/50 font-medium"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                  <Globe size={14} /> Website
                </Label>
                <Input 
                  placeholder="https://yourportfolio.com" 
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  className="rounded-xl h-12 border-border/50 bg-slate-50/50 font-medium"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                  <Phone size={14} /> Phone
                </Label>
                <Input 
                  placeholder="+992 000 000 000" 
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="rounded-xl h-12 border-border/50 bg-slate-50/50 font-medium"
                />
              </div>
            </div>
          </div>

          <div className="aj-card p-8 space-y-6">
            <h3 className="text-xl font-black border-b border-border/50 pb-4 flex items-center gap-2">
              <Briefcase size={20} className="text-primary" /> Career Status
            </h3>
            
            <div className="flex items-center justify-between p-4 bg-primary/5 rounded-2xl border border-primary/10">
              <div className="space-y-0.5">
                <Label className="text-sm font-black">Open to Work</Label>
                <p className="text-xs text-muted-foreground font-medium">Show recruiters you are looking for jobs.</p>
              </div>
              <Switch 
                checked={formData.openToWork}
                onCheckedChange={(checked) => setFormData({ ...formData, openToWork: checked })}
                className="data-[state=checked]:bg-emerald-500"
              />
            </div>

            {formData.openToWork && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100 flex items-center gap-3 text-emerald-700"
              >
                <CheckCircle2 size={20} />
                <span className="text-xs font-bold uppercase tracking-wider">Visible to recruiters</span>
              </motion.div>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}
