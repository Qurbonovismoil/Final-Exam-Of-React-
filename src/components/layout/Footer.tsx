"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe, Mail, Users, MessageSquare } from "lucide-react";

export function Footer() {
  const pathname = usePathname();
  const currentYear = new Date().getFullYear();

  if (pathname.startsWith("/auth") || pathname.startsWith("/messages")) {
    return null;
  }

  const footerSections = [
    {
      title: "Платформа",
      links: [
        { label: "Ҷустуҷӯи кор", href: "/jobs" },
        { label: "Ширкатҳо", href: "/organization" },
        { label: "Шабака", href: "/network" },
        { label: "AI Ёвар", href: "/ai" },
      ],
    },
    {
      title: "Барои ширкатҳо",
      links: [
        { label: "Эълони кор", href: "/jobs" },
        { label: "Ҷустуҷӯи талантҳо", href: "/network" },
        { label: "Маркетинги бренд", href: "/organization" },
      ],
    },
    {
      title: "Дастгирӣ",
      links: [
        { label: "Маркази кӯмак", href: "#" },
        { label: "Шартҳои истифода", href: "#" },
        { label: "Сиёсати махфият", href: "#" },
        { label: "Тамос бо мо", href: "#" },
      ],
    },
  ];

  return (
    <footer className="bg-white dark:bg-card border-t border-border mt-auto pb-[calc(1rem+env(safe-area-inset-bottom)+4rem)] md:pb-0">
      <div className="aj-page py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-6">
            <Link href="/" className="flex items-center gap-2 group">
              <span className="grid h-10 w-10 place-content-center rounded-xl bg-primary text-primary-foreground font-bold text-lg shadow-lg shadow-primary/20 transition-transform group-hover:scale-105">
                A
              </span>
              <span className="font-bold text-2xl text-foreground tracking-tight">
                AI-JOB
              </span>
            </Link>
            <p className="text-muted-foreground text-sm max-w-sm leading-relaxed">
              AI-JOB - Ин шабакаи муосири касбӣ барои ҷустуҷӯи кор, кашфи
              истеъдодҳо ва равандҳои кории аз ҷониби AI таъминшуда мебошад.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="#"
                title="LinkedIn"
                className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              >
                <Users size={18} />
              </a>
              <a
                href="#"
                title="Twitter"
                className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              >
                <MessageSquare size={18} />
              </a>
              <a
                href="#"
                title="Facebook"
                className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              >
                <Globe size={18} />
              </a>
              <a
                href="#"
                title="Instagram"
                className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Links Sections */}
          {footerSections.map((section) => (
            <div key={section.title} className="space-y-6">
              <h4 className="font-bold text-sm uppercase tracking-wider text-foreground">
                {section.title}
              </h4>
              <ul className="space-y-4">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200 block"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 mt-12 border-t border-border flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col md:flex-row items-center gap-6 text-xs text-muted-foreground font-medium">
            <span>© {currentYear} AI-JOB. Ҳамаи ҳуқуқҳо маҳфузанд.</span>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5 cursor-pointer hover:text-primary transition-colors">
                <Globe size={14} /> Тоҷикӣ
              </span>
            </div>
          </div>
          <div className="flex items-center gap-8 text-xs text-muted-foreground font-medium">
            <Link href="#" className="hover:text-primary transition-colors">
              Роҳнамо
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              Махфият
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              Шартҳо
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
