import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Save, Eye } from "lucide-react";
import { Link } from "wouter";

interface ArticleEditorProps {
  initialData?: {
    title: string;
    excerpt: string;
    content: string;
    category: string;
    author: string;
    image?: string;
  };
  onSave: (data: any) => void;
}

export default function ArticleEditor({ initialData, onSave }: ArticleEditorProps) {
  const [title, setTitle] = useState(initialData?.title || "");
  const [excerpt, setExcerpt] = useState(initialData?.excerpt || "");
  const [content, setContent] = useState(initialData?.content || "");
  const [category, setCategory] = useState(initialData?.category || "");
  const [author, setAuthor] = useState(initialData?.author || "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ title, excerpt, content, category, author });
  };

  const handlePreview = () => {
    console.log('Preview article:', { title, excerpt, content, category, author });
  };

  return (
    <div className="min-h-screen pb-16">
      <div className="border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/admin">
              <Button variant="ghost" size="sm" data-testid="button-back-to-admin">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Tilbake til dashboard
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <Button variant="outline" onClick={handlePreview} data-testid="button-preview">
                <Eye className="h-4 w-4 mr-2" />
                Forhåndsvis
              </Button>
              <Button onClick={handleSubmit} data-testid="button-save-article">
                <Save className="h-4 w-4 mr-2" />
                Lagre artikkel
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <h1 className="text-3xl font-bold mb-8">
          {initialData ? 'Rediger artikkel' : 'Ny artikkel'}
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Card className="p-6">
            <div className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">Tittel *</Label>
                <Input
                  id="title"
                  placeholder="Skriv inn artikkeltittel..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  data-testid="input-title"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="excerpt">Ingress *</Label>
                <Textarea
                  id="excerpt"
                  placeholder="En kort oppsummering av artikkelen..."
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  required
                  rows={3}
                  data-testid="input-excerpt"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="category">Kategori *</Label>
                  <Select value={category} onValueChange={setCategory} required>
                    <SelectTrigger id="category" data-testid="select-category">
                      <SelectValue placeholder="Velg kategori" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="nyheter">Nyheter</SelectItem>
                      <SelectItem value="sport">Sport</SelectItem>
                      <SelectItem value="kultur">Kultur</SelectItem>
                      <SelectItem value="meninger">Meninger</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="author">Forfatter *</Label>
                  <Input
                    id="author"
                    placeholder="Navn på forfatter..."
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    required
                    data-testid="input-author"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="content">Artikkelinnhold *</Label>
                <Textarea
                  id="content"
                  placeholder="Skriv artikkelen her... Du kan bruke HTML-formatering."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  required
                  rows={12}
                  className="font-serif"
                  data-testid="input-content"
                />
                <p className="text-xs text-muted-foreground">
                  Tips: Bruk &lt;p&gt; for avsnitt, &lt;h2&gt; for underoverskrifter
                </p>
              </div>
            </div>
          </Card>
        </form>
      </div>
    </div>
  );
}
