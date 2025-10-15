import CategoryBadge from '../CategoryBadge';

export default function CategoryBadgeExample() {
  return (
    <div className="flex gap-2 flex-wrap">
      <CategoryBadge category="nyheter" />
      <CategoryBadge category="sport" />
      <CategoryBadge category="kultur" />
      <CategoryBadge category="meninger" />
    </div>
  );
}
