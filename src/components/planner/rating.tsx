import { Badge } from "@/components/ui/badge";
import type { Rating } from "@/lib/activity-planner";

const RATINGS: Record<Rating, { label: string; className: string }> = {
  great: { label: "Great", className: "border-green text-green" },
  good: { label: "Good", className: "border-primary text-primary" },
  fair: { label: "Fair", className: "border-secondary text-secondary" },
  poor: { label: "Poor", className: "border-destructive text-destructive" },
};

export function RatingBadge({ rating }: { readonly rating: Rating }) {
  const { label, className } = RATINGS[rating];
  return <Badge className={className}>{label}</Badge>;
}
