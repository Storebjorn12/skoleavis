import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Plus, FileText, Edit, Trash2, LogOut } from "lucide-react";
import CategoryBadge from "./CategoryBadge";

interface Article {
  id: string;
  title: string;
  category: string;
  author: string;
  date: string;
  status: "published" | "draft";
}

interface AdminDashboardProps {
  articles: Article[];
  onLogout: () => void;
  onDelete: (id: string) => void;
}

export default function AdminDashboard({ articles, onLogout, onDelete }: AdminDashboardProps) {
  return (
    <div className="min-h-screen">
      <div className="border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold">Admin Dashboard</h1>
            <div className="flex items-center gap-2">
              <Link href="/admin/ny">
                <Button data-testid="button-new-article">
                  <Plus className="h-4 w-4 mr-2" />
                  Ny artikkel
                </Button>
              </Link>
              <Button variant="ghost" onClick={onLogout} data-testid="button-logout">
                <LogOut className="h-4 w-4 mr-2" />
                Logg ut
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-6">
          <FileText className="h-6 w-6 text-primary" />
          <h2 className="text-xl font-semibold">Alle artikler</h2>
        </div>

        <div className="space-y-3">
          {articles.map((article) => (
            <Card key={article.id} className="p-4" data-testid={`card-admin-article-${article.id}`}>
              <div className="flex items-center justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <CategoryBadge category={article.category} />
                    {article.status === "draft" && (
                      <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
                        Utkast
                      </span>
                    )}
                  </div>
                  <h3 className="font-semibold mb-1 truncate" data-testid={`text-admin-title-${article.id}`}>
                    {article.title}
                  </h3>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <span>{article.author}</span>
                    <span>•</span>
                    <span>{article.date}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Link href={`/admin/rediger/${article.id}`}>
                    <Button variant="ghost" size="sm" data-testid={`button-edit-${article.id}`}>
                      <Edit className="h-4 w-4" />
                    </Button>
                  </Link>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => onDelete(article.id)}
                    data-testid={`button-delete-${article.id}`}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}

          {articles.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>Ingen artikler ennå. Opprett din første artikkel!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
