import ArticlePage from '../ArticlePage';
import articleImage from '@assets/stock_images/high_school_students_a9f5d055.jpg';

export default function ArticlePageExample() {
  const content = `
    <p>Etter lang planlegging og flere års venting, står endelig skolens nye forskningslaboratorium klart for bruk. Det moderne laboratoriet skal tilby elevene muligheten til å utføre avanserte eksperimenter innen kjemi, fysikk og biologi.</p>
    
    <p>"Dette er en milepæl for vår skole," sier rektor Anne Hansen. "Vi har nå utstyr som kan måle seg med universitetsnivå, og det åpner helt nye muligheter for praktisk læring."</p>
    
    <h2>Moderne utstyr</h2>
    
    <p>Laboratoriet er utstyrt med de nyeste instrumentene, inkludert spektrofotometer, pH-meter med datalogging, og avanserte mikroskoper. Det er også etablert egne stasjoner for hver elevgruppe, slik at alle får hands-on erfaring.</p>
    
    <p>Elevene i klasse 3A fikk være de første til å teste ut det nye utstyret i går. "Det er utrolig inspirerende å jobbe med profesjonelt utstyr," forteller elev Marcus Johansen. "Det gjør at vi virkelig føler oss som ekte forskere."</p>
  `;

  return (
    <ArticlePage
      title="Skolens nye laboratorie åpner neste uke"
      content={content}
      image={articleImage}
      category="nyheter"
      author="Emma Larsen"
      date="14. oktober 2025"
      readTime="5 min"
    />
  );
}
