import Link from "next/link";
import { Github, Linkedin, Twitter, Instagram } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function Footer() {
  const developerImage = PlaceHolderImages.find((p) => p.id === "developer-photo");

  return (
    <footer className="bg-[#050505] border-t border-white/10 text-white">
      <div className="container mx-auto px-6 md:px-12 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-10 pb-8 border-b border-white/10">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Avatar className="h-12 w-12 border-2 border-primary">
                {developerImage && <AvatarImage src={developerImage.imageUrl} alt="Jayavignesh" />}
                <AvatarFallback>JV</AvatarFallback>
              </Avatar>
            </Link>
            <div>
              <Link href="/" className="font-anton text-2xl tracking-wider hover:text-primary transition-colors">
                JAYAVIGNESH<span className="text-primary">.</span>
              </Link>
              <p className="text-xs text-muted-foreground font-mono uppercase tracking-wider">
                UI/UX Designer, Full-Stack &amp; App Developer
              </p>
            </div>
          </div>

          <nav className="flex flex-wrap gap-6 sm:gap-8 font-mono text-sm uppercase tracking-wider">
            <Link href="/" className="text-white/70 hover:text-primary transition-colors">
              Home
            </Link>
            <Link href="/about" className="text-white/70 hover:text-primary transition-colors">
              About
            </Link>
            <Link href="/projects" className="text-white/70 hover:text-primary transition-colors">
              Project
            </Link>
            <Link href="/process" className="text-white/70 hover:text-primary transition-colors">
              Process
            </Link>
            <Link href="/contact" className="text-white/70 hover:text-primary transition-colors">
              Contact
            </Link>
          </nav>

          <div className="flex gap-4">
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-white/15 hover:border-primary flex items-center justify-center text-white/70 hover:text-primary transition-colors"
              aria-label="Twitter"
            >
              <Twitter className="w-4 h-4" />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-white/15 hover:border-primary flex items-center justify-center text-white/70 hover:text-primary transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-white/15 hover:border-primary flex items-center justify-center text-white/70 hover:text-primary transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="https://www.instagram.com/_who.is.viki_?igsh=MWtlbmFodXp2bHIwMg=="
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-white/15 hover:border-primary flex items-center justify-center text-white/70 hover:text-primary transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-mono text-muted-foreground uppercase tracking-widest">
          <p>© {new Date().getFullYear()} JAYAVIGNESH. ALL RIGHTS RESERVED.</p>
          <p className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary inline-block"></span>
            BUILT FOR IMPACT & SPEED
          </p>
        </div>
      </div>
    </footer>
  );
}
