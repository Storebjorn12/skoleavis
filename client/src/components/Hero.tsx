import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Clock } from "lucide-react";
import CategoryBadge from "@/components/CategoryBadge";

interface HeroProps {
  title: string;
  excerpt: string;
  image: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  articleId: string;
}

export default function Hero({ title, excerpt, image, category, author, date, readTime, articleId }: HeroProps) {
  return (
    <div className="relative h-[70vh] min-h-[500px] overflow-hidden rounded-lg">
      <img 
        src={image} 
        alt={title}
        className="absolute inset-0 w-full h-full object-cover"
      />
      
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
      
      <div className="absolute inset-0 flex items-end">
        <div className="container mx-auto px-4 pb-12 md:pb-16">
          <div className="max-w-3xl">
            <CategoryBadge category={category} className="mb-4" />
            
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight">
              {title}
            </h1>
            
            <p className="text-lg md:text-xl text-white/90 mb-6 line-clamp-2">
              {excerpt}
            </p>
            
            <div className="flex items-center gap-4 text-white/80 text-sm mb-6">
              <span data-testid="text-author">Av {author}</span>
              <span>•</span>
              <span data-testid="text-date">{date}</span>
              <span>•</span>
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span data-testid="text-read-time">{readTime}</span>
              </div>
            </div>
            
            <Link href={`/artikkel/${articleId}`}>
              <Button size="lg" variant="default" data-testid="button-read-article">
                Les artikkelen
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
