import { Clock, ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import CategoryBadge from "./CategoryBadge";

interface ArticlePageProps {
  title: string;
  content: string;
  image?: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
}

export default function ArticlePage({ title, content, image, category, author, date, readTime }: ArticlePageProps) {
  return (
    <article className="pb-16">
      <Link href="/">
        <Button variant="ghost" size="sm" className="mb-6" data-testid="button-back">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Tilbake
        </Button>
      </Link>

      {image && (
        <div className="relative aspect-[21/9] mb-8 rounded-lg overflow-hidden">
          <img 
            src={image} 
            alt={title}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <div className="max-w-3xl mx-auto">
        <CategoryBadge category={category} className="mb-4" />
        
        <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight" data-testid="text-article-title">
          {title}
        </h1>
        
        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-8 pb-6 border-b">
          <span data-testid="text-article-author">Av {author}</span>
          <span>•</span>
          <span data-testid="text-article-date">{date}</span>
          <span>•</span>
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span data-testid="text-article-read-time">{readTime}</span>
          </div>
        </div>
        
        <div 
          className="prose prose-lg max-w-none font-serif" 
          data-testid="text-article-content"
          dangerouslySetInnerHTML={{ __html: content }}
        />
      </div>
    </article>
  );
}
