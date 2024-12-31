import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

interface StatCardLayoutProps {
  title: string;
  children: React.ReactNode;
  isLoading?: boolean;
}

export function CardLayout({ children }: { children: React.ReactNode }) {
  return (
    <Card className="border-0 bg-gray-100 text-center dark:bg-gray-700">
      {children}
    </Card>
  );
}

export default function StatCardLayout({
  title,
  children,
  isLoading = false,
}: StatCardLayoutProps) {
  return (
    <CardLayout>
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-light">
          {isLoading ? (
            <div className="flex justify-center">
              <Skeleton className="h-6 w-32 bg-gray-200 dark:bg-gray-800" />
            </div>
          ) : (
            title
          )}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex flex-col items-center space-y-2">
            <Skeleton className="h-12 w-[250px] bg-gray-200 dark:bg-gray-800" />
          </div>
        ) : (
          children
        )}
      </CardContent>
    </CardLayout>
  );
}
