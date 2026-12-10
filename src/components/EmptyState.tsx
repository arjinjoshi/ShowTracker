import type { ReactNode } from "react";
import { Link } from "react-router";

interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  body: string;
  action?: { to: string; label: string };
}

const EmptyState = ({ icon, title, body, action }: EmptyStateProps) => (
  <div className="flex flex-col items-center rounded-2xl border border-dashed border-line px-6 py-16 text-center">
    <div className="mb-4 grid size-14 place-items-center rounded-full bg-surface-2 text-accent-text">{icon}</div>
    <h2 className="text-2xl font-bold">{title}</h2>
    <p className="mt-2 max-w-md text-muted">{body}</p>
    {action && (
      <Link
        to={action.to}
        className="mt-6 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink transition-transform active:scale-95"
      >
        {action.label}
      </Link>
    )}
  </div>
);

export default EmptyState;
