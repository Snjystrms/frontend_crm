import { Card } from "../ui/card";
import { cn } from "../../lib/utils";

interface DashboardCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  title?: string;
  period?: string;
}

export function DashboardCard({ 
  children, 
  className,
  ...props 
}: DashboardCardProps) {
  return (
    <Card 
      className={cn(
        "p-6 shadow-sm hover:shadow-md transition-shadow duration-200",
        className
      )}
      {...props}
    >
      {children}
    </Card>
  );
}

export function DashboardCardHeader({ title, period }: { title?: string; period?: string }) {
  if (!title && !period) return null;
  
  return (
    <div className="mb-4">
      {title && <h3 className="text-lg font-medium">{title}</h3>}
      {period && <p className="text-sm text-gray-500">{period}</p>}
    </div>
  );
}

export function AdminDashboard() {
  return (
    <div className="space-y-6">
      <DashboardCard>
        <DashboardCardHeader title="Welcome Admin" period="Today" />
        <div className="text-2xl">Here&apos;s your overview</div>
        {/* Add more dashboard cards here */}
      </DashboardCard>
      {/* Add other components or cards for Admin here */}
    </div>
  );
}
