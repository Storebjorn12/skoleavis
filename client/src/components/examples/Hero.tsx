import Hero from '../Hero';
import heroImage from '@assets/stock_images/high_school_students_a9f5d055.jpg';

export default function HeroExample() {
  return (
    <Hero
      title="Skolens nye laboratorie åpner neste uke"
      excerpt="Etter lang planlegging står endelig det nye forskningslaboratoriet klart. Elevene kan se frem til moderne utstyr og spennende eksperimenter."
      image={heroImage}
      category="nyheter"
      author="Emma Larsen"
      date="14. oktober 2025"
      readTime="5 min"
      articleId="1"
    />
  );
}
