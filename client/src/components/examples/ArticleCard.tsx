import ArticleCard from '../ArticleCard';
import articleImage from '@assets/stock_images/high_school_students_02de0a6f.jpg';

export default function ArticleCardExample() {
  return (
    <div className="max-w-sm">
      <ArticleCard
        id="2"
        title="Fotballaget vinner regionsfinalen"
        excerpt="I en spennende kamp sikret skolens fotballag seg seieren mot toppkonkurrenten."
        image={articleImage}
        category="sport"
        author="Jonas Berg"
        date="13. oktober 2025"
        readTime="4 min"
      />
    </div>
  );
}
