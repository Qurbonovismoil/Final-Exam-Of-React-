import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { User, MapPin, Briefcase, GraduationCap, Settings, Mail, Phone, Loader2, Camera } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTranslations } from "@/src/i18n";
import { 
  useProfileQuery, 
  useExperienceQuery, 
  useEducationQuery, 
  useSkillsQuery, 
  useUploadPhotoMutation,
  useUpdateProfileMutation
} from "@/src/hooks/useProfileQueries";
import { useRef } from "react";
import { toast } from "sonner";
import { useAppSelector } from "@/src/store";

export default function Profile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const t = useTranslations("Profile");
  const authUser = useAppSelector((s) => s.auth.user);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Get current user ID if "me" is passed
  const userId = id === "me" ? authUser?.id : id;
  const isOwnProfile = String(userId) === String(authUser?.id);

  const { data: profile, isLoading: isProfileLoading } = useProfileQuery(userId);
  const { data: experience } = useExperienceQuery(userId);
  const { data: education } = useEducationQuery(userId);
  const { data: skills } = useSkillsQuery(userId);

  const uploadPhotoMutation = useUploadPhotoMutation();
  const updateProfileMutation = useUpdateProfileMutation();

  const handleAvatarClick = () => {
    if (isOwnProfile) {
      fileInputRef.current?.click();
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    toast.promise(
      uploadPhotoMutation.mutateAsync(file).then(async (photoUrl) => {
        if (profile?.id) {
          await updateProfileMutation.mutateAsync({
            id: profile.id,
            payload: { photoUrl }
          });
        }
        return photoUrl;
      }),
      {
        loading: 'Uploading photo...',
        success: 'Avatar updated successfully!',
        error: 'Failed to upload photo',
      }
    );
  };

  const getAvatarUrl = (url: string | undefined | null) => {
    if (!url) return null;
    if (url.startsWith("http") || url.startsWith("data:")) return url;
    return `/${url}`;
  };

  if (isProfileLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] gap-4">
        <Loader2 className="w-12 h-12 text-primary animate-spin" />
        <p className="text-muted-foreground font-medium animate-pulse">Loading profile...</p>
      </div>
    );
  }

  if (!profile && !isProfileLoading) {
    // If it's my own profile and it doesn't exist, redirect to create it
    if (isOwnProfile) {
      return (
        <div className="flex flex-col items-center justify-center h-[60vh] text-center p-8">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-6">
            <User size={40} />
          </div>
          <h2 className="text-3xl font-black">Welcome to AI-JOB!</h2>
          <p className="text-muted-foreground mt-2 max-w-md mx-auto">
            You haven't created your professional profile yet. Create it now to start applying for jobs and connecting with others.
          </p>
          <Button 
            className="mt-8 rounded-2xl h-12 px-10 font-black shadow-lg shadow-primary/20" 
            onClick={() => navigate('/profile/edit')}
          >
            Create My Profile
          </Button>
        </div>
      );
    }

    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center p-8">
        <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center text-muted-foreground mb-4">
          <User size={40} />
        </div>
        <h2 className="text-2xl font-black">Profile Not Found</h2>
        <p className="text-muted-foreground mt-2">The user you are looking for does not exist or has not created a profile yet.</p>
        <Button className="mt-6 rounded-xl" onClick={() => navigate(-1)}>Go Back</Button>
      </div>
    );
  }

  const avatarUrl = getAvatarUrl(profile?.photoUrl || profile?.imageUrl);

  return (
    <div className="max-w-4xl mx-auto py-8 space-y-8 animate-in fade-in duration-500">
      {/* Profile Header */}
      <div className="aj-card overflow-hidden">
        <div className="h-40 bg-gradient-to-r from-primary/20 to-accent/20 relative">
          <div className="absolute -bottom-16 left-8">
            <div 
              onClick={handleAvatarClick}
              className={`w-32 h-32 rounded-3xl bg-background border-4 border-background shadow-xl overflow-hidden flex items-center justify-center text-primary border-border relative group ${isOwnProfile ? 'cursor-pointer' : ''}`}
            >
              {avatarUrl ? (
                <img src={avatarUrl} alt={profile?.fullName} className="w-full h-full object-cover" />
              ) : (
                <User size={64} />
              )}
              
              {isOwnProfile && (
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Camera className="text-white" size={32} />
                </div>
              )}
              
              {uploadPhotoMutation.isPending && (
                <div className="absolute inset-0 bg-background/60 flex items-center justify-center">
                  <Loader2 className="w-8 h-8 text-primary animate-spin" />
                </div>
              )}
            </div>
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*" 
              onChange={handleFileChange}
            />
          </div>
          <div className="absolute bottom-4 right-4">
            {isOwnProfile && (
              <Button 
                variant="secondary" 
                size="sm" 
                className="rounded-xl font-bold bg-white/90 hover:bg-white shadow-lg"
                onClick={() => navigate('/profile/edit')}
              >
                <Settings size={16} className="mr-2" /> {t("edit_profile") || "Edit Profile"}
              </Button>
            )}
          </div>
        </div>
        <div className="pt-20 px-8 pb-8 space-y-4">
          <div>
            <h1 className="text-3xl font-black">{profile?.fullName || profile?.firstName ? `${profile.firstName} ${profile.lastName || ''}` : `User Profile #${userId}`}</h1>
            <p className="text-primary font-bold text-lg">{profile?.headline || "No headline provided"}</p>
          </div>
          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground font-medium">
            <span className="flex items-center gap-1.5"><MapPin size={16} /> {profile?.location || "No location"}</span>
            <span className="flex items-center gap-1.5"><Mail size={16} /> {profile?.email || authUser?.email || "No email"}</span>
            <span className="flex items-center gap-1.5"><Phone size={16} /> {profile?.phoneNumber || "No phone"}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* About Section */}
        <div className="md:col-span-2 space-y-8">
          <div className="aj-card p-6 space-y-4">
            <h2 className="text-xl font-black border-b border-border/50 pb-2 flex items-center gap-2">
              <User size={20} className="text-primary" /> {t("about") || "About"}
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {profile?.about || "No bio provided yet."}
            </p>
          </div>

          <div className="aj-card p-6 space-y-4">
            <h2 className="text-xl font-black border-b border-border/50 pb-2 flex items-center gap-2">
              <Briefcase size={20} className="text-primary" /> {t("experience") || "Experience"}
            </h2>
            <div className="space-y-6">
              {experience?.length > 0 ? (
                experience.map((exp: any) => (
                  <div key={exp.id} className="relative pl-6 border-l-2 border-primary/20">
                    <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-primary" />
                    <h3 className="font-bold">{exp.title}</h3>
                    <p className="text-sm font-medium">{exp.companyName} • {exp.startDate} - {exp.endDate || "Present"}</p>
                    <p className="text-xs text-muted-foreground mt-1">{exp.description}</p>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground italic">No experience listed.</p>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar Sections */}
        <div className="space-y-8">
          <div className="aj-card p-6 space-y-4">
            <h2 className="text-lg font-black border-b border-border/50 pb-2 flex items-center gap-2">
              <GraduationCap size={18} className="text-primary" /> {t("education") || "Education"}
            </h2>
            <div className="space-y-4">
              {education?.length > 0 ? (
                education.map((edu: any) => (
                  <div key={edu.id}>
                    <h4 className="text-sm font-bold">{edu.degree}</h4>
                    <p className="text-xs text-muted-foreground">{edu.schoolName} • {edu.graduationDate}</p>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground italic">No education listed.</p>
              )}
            </div>
          </div>

          <div className="aj-card p-6 space-y-4">
            <h2 className="text-lg font-black border-b border-border/50 pb-2">{t("skills") || "Skills"}</h2>
            <div className="flex flex-wrap gap-2">
              {skills?.length > 0 ? (
                skills.map((skill: any) => (
                  <span key={skill.id} className="px-3 py-1 bg-primary/5 border border-primary/10 rounded-lg text-xs font-bold text-primary">
                    {skill.name || skill.skillName}
                  </span>
                ))
              ) : (
                <p className="text-sm text-muted-foreground italic">No skills listed.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
