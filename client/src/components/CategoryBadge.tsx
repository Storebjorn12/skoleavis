import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface CategoryBadgeProps {
  category: string;
  className?: string;
}

const categoryColors: Record<string, string> = {
  nyheter: "bg-primary text-primary-foreground border-primary-border",
  sport: "bg-chart-4 text-white border-chart-4",
  kultur: "bg-chart-2 text-white border-chart-2",
  meninger: "bg-chart-3 text-white border-chart-3",
};

const categoryLabels: Record<string, string> = {
  nyheter: "Nyheter",
  sport: "Sport",
  kultur: "Kultur",
  meninger: "Meninger",
};

export default function CategoryBadge({ category, className }: CategoryBadgeProps) {
  const normalizedCategory = category.toLowerCase();
  const colorClass = categoryColors[normalizedCategory] || "bg-muted text-muted-foreground";
  const label = categoryLabels[normalizedCategory] || category;

  return (
    <Badge 
      variant="outline" 
      className={cn(colorClass, "text-xs font-semibold", className)}
      data-testid={`badge-category-${normalizedCategory}`}
    >
      {label}
    </Badge>
  );
}
