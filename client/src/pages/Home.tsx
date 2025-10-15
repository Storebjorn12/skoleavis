import { Link } from "wouter";
import { Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ArticleGrid from "@/components/ArticleGrid";
import heroImage from '@assets/stock_images/high_school_students_a9f5d055.jpg';
import articleImage from '@assets/stock_images/high_school_students_02de0a6f.jpg';

export default function Home() {
  const featuredArticle = {
    title: "Skolens nye laboratorie åpner neste uke",
    excerpt: "Etter lang planlegging står endelig det nye forskningslaboratoriet klart. Elevene kan se frem til moderne utstyr og spennende eksperimenter.",
    image: heroImage,
    category: "nyheter",
    author: "Emma Larsen",
    date: "14. oktober 2025",
    readTime: "5 min",
    articleId: "1"
  };

  const articles = [
    {
      id: "2",
      title: "Fotballaget vinner regionsfinalen",
      excerpt: "I en spennende kamp sikret skolens fotballag seg seieren mot toppkonkurrenten med 3-2.",
      image: articleImage,
      category: "sport",
      author: "Jonas Berg",
      date: "13. oktober 2025",
      readTime: "4 min"
    },
    {
      id: "3",
      title: "Teatergruppen imponerer med årets forestilling",
      excerpt: "Skolens teatergruppe leverte en fantastisk forestilling av 'Peer Gynt' som fikk publikum til å juble.",
      category: "kultur",
      author: "Sofia Andersen",
      date: "12. oktober 2025",
      readTime: "6 min"
    },
    {
      id: "4",
      title: "Ny støydemping i kantina",
      excerpt: "Elevrådet har jobbet for bedre akustikk i kantineområdet, og endelig er tiltakene på plass.",
      category: "nyheter",
      author: "Marcus Solberg",
      date: "11. oktober 2025",
      readTime: "3 min"
    },
    {
      id: "5",
      title: "Debatten om leksefri: Hva mener elevene?",
      excerpt: "Vi har snakket med elever fra ulike trinn om deres meninger om leksefri skole.",
      category: "meninger",
      author: "Lisa Nordby",
      date: "10. oktober 2025",
      readTime: "7 min"
    },
    {
      id: "6",
      title: "Håndballaget klar for sluttspill",
      excerpt: "Etter en strålende sesong er skolens håndballjenter klar for sluttspillet i serien.",
      image: articleImage,
      category: "sport",
      author: "Emma Larsen",
      date: "9. oktober 2025",
      readTime: "5 min"
    },
    {
      id: "7",
      title: "Kunstutstilling viser elevenes kreativitet",
      excerpt: "Årets kunstutstilling på biblioteket er nå åpen og viser fantastiske verk fra elever på alle trinn.",
      category: "kultur",
      author: "Sofia Andersen",
      date: "8. oktober 2025",
      readTime: "4 min"
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      <main>
        <div className="container mx-auto px-4 py-8">
          <Hero {...featuredArticle} />
          <ArticleGrid articles={articles} title="Siste artikler" />
        </div>
      </main>

      <footer className="border-t py-8 mt-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center gap-4">
            <Link href="/admin">
              <Button variant="ghost" size="sm" data-testid="button-settings">
                <Settings className="h-4 w-4 mr-2" />
                Innstillinger
              </Button>
            </Link>
            <p className="text-sm text-muted-foreground">© 2025 Argus Skoleavis. Alle rettigheter reservert.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
