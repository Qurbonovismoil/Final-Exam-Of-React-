"use client";

import { Button } from "@/components/ui/button";
import { Plus, Newspaper, RefreshCcw, LayoutGrid } from "lucide-react";
import { useOrganizationQuery } from "@/src/hooks/useOrganizationQueries";
import { usePostsQuery } from "@/src/hooks/usePost";
import { useOrganizationUIStore } from "@/src/store/useOrganizationUIStore";
import { PostItem } from "./PostItem";
import { PostFeedItem } from "@/src/hooks/usePost";
import { motion, AnimatePresence } from "framer-motion";

interface OrgPostsProps {
  orgId: string;
  isOwner: boolean;
  numericOrgId?: number;
}

export function OrgPosts({ orgId, isOwner, numericOrgId }: OrgPostsProps) {
  const { data: posts, isLoading: isLoadingPosts } = usePostsQuery();
  const { data: org } = useOrganizationQuery(orgId);
  const setAddPostOpen = useOrganizationUIStore((s) => s.setAddPostOpen);

  if (isLoadingPosts) {
    return (
      <div className="flex flex-col items-center justify-center py-32 space-y-6">
        <div className="relative">
          <RefreshCcw size={48} className="animate-spin text-primary/30" />
          <LayoutGrid
            size={24}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-primary animate-pulse"
          />
        </div>
        <div className="text-center space-y-2">
          <p className="text-sm font-black text-muted-foreground uppercase tracking-widest">
            Дар ҳоли ҷустуҷӯ
          </p>
          <p className="text-xs font-bold text-muted-foreground/60">
            Ҷамъоварии навигариҳои навтарин...
          </p>
        </div>
      </div>
    );
  }

  // Filter posts by organizationId
  const orgPosts =
    posts?.filter(
      (p: PostFeedItem & { organizationId?: number }) =>
        p.organizationId === numericOrgId,
    ) || [];

  return (
    <div className="space-y-10">
      <div className="flex items-center justify-between px-2">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20 shadow-inner">
            <Newspaper size={24} />
          </div>
          <div>
            <h2 className="text-2xl font-black text-foreground tracking-tight">
              Навигариҳои ширкат
            </h2>
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">
              {orgPosts.length} Нашрия
            </p>
          </div>
        </div>

        {isOwner && (
          <Button
            onClick={() => setAddPostOpen(true)}
            className="bg-primary text-primary-foreground hover:shadow-xl hover:shadow-primary/20 transition-all rounded-2xl h-12 px-8 font-black text-sm uppercase tracking-widest group"
          >
            <Plus
              size={18}
              className="mr-2 group-hover:rotate-90 transition-transform duration-300"
            />
            Иловаи нав
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-8">
        <AnimatePresence mode="popLayout">
          {orgPosts.length > 0 ? (
            orgPosts
              .sort(
                (a: PostFeedItem, b: PostFeedItem) =>
                  new Date(b.createdAt).getTime() -
                  new Date(a.createdAt).getTime(),
              )
              .map((post: PostFeedItem, idx: number) => (
                <PostItem
                  key={post.id}
                  post={post}
                  orgName={org?.name}
                  orgLogo={org?.logoUrl}
                />
              ))
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="aj-card border-dashed border-2 border-border/50 bg-secondary/10 flex flex-col items-center justify-center py-24 text-center space-y-8"
            >
              <div className="w-24 h-24 rounded-full bg-background flex items-center justify-center shadow-2xl relative">
                <Newspaper size={40} className="text-muted-foreground/20" />
                <motion.div
                  animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.3, 0.1] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute inset-0 rounded-full bg-primary/20"
                />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-black text-foreground tracking-tight">
                  Ҳоло навигарие нест
                </h3>
                <p className="text-sm font-medium text-muted-foreground max-w-xs mx-auto">
                  Дар ин бахш навигариҳо ва эълонҳои муҳими ширкат нашр
                  мешаванд.
                </p>
              </div>
              {isOwner && (
                <Button
                  onClick={() => setAddPostOpen(true)}
                  variant="outline"
                  className="rounded-2xl h-12 px-8 border-2 font-black text-sm uppercase tracking-widest hover:bg-primary hover:text-white hover:border-primary transition-all"
                >
                  <Plus size={18} className="mr-2" />
                  Аввалинро нашр кунед
                </Button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
