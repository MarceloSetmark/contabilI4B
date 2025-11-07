import React from "react";

interface Props {
  title: string;
  icon?: React.ReactNode;
  actionLabel?: string;
  onAction?: () => void;
  isOpen?: boolean;
  onToggle?: () => void;
  children?: React.ReactNode;
}

/**
 * Reusable accordion card used by each section – UI premium
 */
export default function SidebarCard({
  title,
  icon,
  actionLabel,
  onAction,
  isOpen = false,
  onToggle,
  children,
}: Props) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={onToggle}
        className="w-full flex items-center justify-between px-5 py-4 hover:bg-gray-50 transition"
      >
        <div className="flex items-center gap-4">
          <div className="w-9 h-9 flex items-center justify-center rounded-md bg-gray-100 text-gray-600">
            {icon}
          </div>
          <div className="text-left">
            <div className="text-sm font-medium text-gray-800">{title}</div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {actionLabel && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onAction?.();
              }}
              className="text-sm text-blue-600 hover:text-blue-700"
            >
              {actionLabel}
            </button>
          )}

          <svg
            className={`w-4 h-4 text-gray-400 transform transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden
          >
            <path d="M6 8l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </button>

      <div
        className={`px-5 pb-5 transition-all duration-300 ${
          isOpen ? "max-h-[900px] pt-3" : "max-h-0 overflow-hidden"
        }`}
      >
        {children}
      </div>
    </div>
  );
}
