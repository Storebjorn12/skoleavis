import { useRoute, Link } from "wouter";
import { Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import ArticlePage from "@/components/ArticlePage";
import articleImage from '@assets/stock_images/high_school_students_a9f5d055.jpg';

export default function Article() {
  const [, params] = useRoute("/artikkel/:id");

  const article = {
    title: "Skolens nye laboratorie åpner neste uke",
    content: `
      <p>Etter lang planlegging og flere års venting, står endelig skolens nye forskningslaboratorium klart for bruk. Det moderne laboratoriet skal tilby elevene muligheten til å utføre avanserte eksperimenter innen kjemi, fysikk og biologi.</p>
      
      <p>"Dette er en milepæl for vår skole," sier rektor Anne Hansen. "Vi har nå utstyr som kan måle seg med universitetsnivå, og det åpner helt nye muligheter for praktisk læring."</p>
      
      <h2>Moderne utstyr</h2>
      
      <p>Laboratoriet er utstyrt med de nyeste instrumentene, inkludert spektrofotometer, pH-meter med datalogging, og avanserte mikroskoper. Det er også etablert egne stasjoner for hver elevgruppe, slik at alle får hands-on erfaring.</p>
      
      <p>Elevene i klasse 3A fikk være de første til å teste ut det nye utstyret i går. "Det er utrolig inspirerende å jobbe med profesjonelt utstyr," forteller elev Marcus Johansen. "Det gjør at vi virkelig føler oss som ekte forskere."</p>
      
      <h2>Åpning neste uke</h2>
      
      <p>Den offisielle åpningen av laboratoriet finner sted neste mandag, hvor både elever, foreldre og lokale politikere er invitert til å se de nye fasilitetene.</p>
    `,
    image: articleImage,
    category: "nyheter",
    author: "Emma Larsen",
    date: "14. oktober 2025",
    readTime: "5 min"
  };

  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <ArticlePage {...article} />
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
