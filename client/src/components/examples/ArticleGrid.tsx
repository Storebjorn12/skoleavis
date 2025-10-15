import ArticleGrid from '../ArticleGrid';
import articleImage from '@assets/stock_images/high_school_students_02de0a6f.jpg';

export default function ArticleGridExample() {
  const articles = [
    {
      id: "1",
      title: "Skolens nye laboratorie åpner neste uke",
      excerpt: "Etter lang planlegging står endelig det nye forskningslaboratoriet klart.",
      image: articleImage,
      category: "nyheter",
      author: "Emma Larsen",
      date: "14. oktober 2025",
      readTime: "5 min"
    },
    {
      id: "2",
      title: "Teatergruppen imponerer med årets forestilling",
      excerpt: "Skolens teatergruppe leverte en fantastisk forestilling av 'Peer Gynt'.",
      category: "kultur",
      author: "Sofia Andersen",
      date: "12. oktober 2025",
      readTime: "6 min"
    },
    {
      id: "3",
      title: "Ny støydemping i kantina",
      excerpt: "Elevrådet har jobbet for bedre akustikk i kantineområdet.",
      category: "nyheter",
      author: "Marcus Solberg",
      date: "11. oktober 2025",
      readTime: "3 min"
    }
  ];

  return <ArticleGrid articles={articles} title="Siste artikler" />;
}
