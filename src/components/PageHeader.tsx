import type { ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  description?: string;
  children?: ReactNode;
}

const PageHeader = ({ title, description, children }: PageHeaderProps) => (
  <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
    <div className="max-w-2xl">
      <h1 className="text-4xl font-extrabold sm:text-5xl">{title}</h1>
      {description && <p className="mt-2 text-muted">{description}</p>}
    </div>
    {children}
  </div>
);

export default PageHeader;
