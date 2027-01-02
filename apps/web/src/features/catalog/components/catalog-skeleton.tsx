import { Skeleton } from "@/components/ui/skeleton";

export function CatalogSkeleton() {
  return <div className="catalog-layout" aria-busy="true" aria-label="Loading catalog"><aside className="catalog-sidebar"><Skeleton className="h-12" /><Skeleton className="mt-4 h-64" /></aside><div><Skeleton className="mb-4 h-12" /><div className="catalog-grid">{Array.from({ length: 6 }, (_, index) => <div key={index} className="ui-card p-3"><Skeleton className="aspect-square" /><Skeleton className="mt-3 h-5" /><Skeleton className="mt-2 h-4 w-2/3" /></div>)}</div></div></div>;
}
