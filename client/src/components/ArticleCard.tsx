import { Link } from "wouter";
import { Card } from "@/components/ui/card";
import { Clock } from "lucide-react";
import CategoryBadge from "./CategoryBadge";

interface ArticleCardProps {
  id: string;
  title: string;
  excerpt: string;
  image?: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
}

export default function ArticleCard({ id, title, excerpt, image, category, author, date, readTime }: ArticleCardProps) {
  return (
    <Link href={`/artikkel/${id}`}>
      <Card className="overflow-hidden hover-elevate active-elevate-2 cursor-pointer h-full flex flex-col" data-testid={`card-article-${id}`}>
        {image && (
          <div className="aspect-[4/3] overflow-hidden bg-muted">
            <img 
              src={image} 
              alt={title}
              className="w-full h-full object-cover transition-transform hover:scale-105"
            />
          </div>
        )}
        
        <div className="p-4 flex-1 flex flex-col">
          <CategoryBadge category={category} className="mb-3" />
          
          <h3 className="text-lg font-bold mb-2 line-clamp-2" data-testid={`text-title-${id}`}>
            {title}
          </h3>
          
          <p className="text-sm text-muted-foreground mb-4 line-clamp-2 flex-1" data-testid={`text-excerpt-${id}`}>
            {excerpt}
          </p>
          
          <div className="flex items-center gap-3 text-xs text-muted-foreground pt-3 border-t">
            <span data-testid={`text-author-${id}`}>{author}</span>
            <span>•</span>
            <span data-testid={`text-date-${id}`}>{date}</span>
            <span>•</span>
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              <span data-testid={`text-read-time-${id}`}>{readTime}</span>
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
}
