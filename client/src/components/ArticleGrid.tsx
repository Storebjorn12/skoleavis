import ArticleCard from "./ArticleCard";

interface Article {
  id: string;
  title: string;
  excerpt: string;
  image?: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
}

interface ArticleGridProps {
  articles: Article[];
  title?: string;
}

export default function ArticleGrid({ articles, title }: ArticleGridProps) {
  return (
    <div className="py-12">
      {title && (
        <h2 className="text-3xl font-bold mb-8" data-testid="text-grid-title">{title}</h2>
      )}
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.map((article) => (
          <ArticleCard key={article.id} {...article} />
        ))}
      </div>
    </div>
  );
}
