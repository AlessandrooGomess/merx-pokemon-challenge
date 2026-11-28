import Link from "next/link";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  preservedParams?: Record<string, string | undefined>;
}

function buildPageHref(
  page: number,
  preservedParams: Record<string, string | undefined>,
): string {
  const params = new URLSearchParams();

  for (const [key, value] of Object.entries(preservedParams)) {
    if (value) {
      params.set(key, value);
    }
  }

  if (page > 1) {
    params.set("page", String(page));
  }

  const query = params.toString();
  return query ? `/?${query}` : "/";
}

function getVisiblePages(
  currentPage: number,
  totalPages: number,
): (number | "ellipsis")[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const pages: (number | "ellipsis")[] = [1];
  const start = Math.max(2, currentPage - 1);
  const end = Math.min(totalPages - 1, currentPage + 1);

  if (start > 2) {
    pages.push("ellipsis");
  }

  for (let page = start; page <= end; page++) {
    pages.push(page);
  }

  if (end < totalPages - 1) {
    pages.push("ellipsis");
  }

  pages.push(totalPages);
  return pages;
}

export function Pagination({
  currentPage,
  totalPages,
  preservedParams = {},
}: PaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  const hasPrevious = currentPage > 1;
  const hasNext = currentPage < totalPages;
  const visiblePages = getVisiblePages(currentPage, totalPages);

  const navButtonClass =
    "inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-900";
  const disabledButtonClass =
    "inline-flex cursor-not-allowed items-center gap-1.5 rounded-xl border border-zinc-200/70 px-4 py-2 text-sm font-medium text-zinc-400 dark:border-zinc-800/70 dark:text-zinc-600";

  return (
    <nav
      aria-label="Paginação"
      className="mt-8 flex items-center justify-between gap-4 border-t border-zinc-200 pt-6 dark:border-zinc-800"
    >
      {hasPrevious ? (
        <Link
          href={buildPageHref(currentPage - 1, preservedParams)}
          className={navButtonClass}
        >
          <span aria-hidden="true">‹</span> Anterior
        </Link>
      ) : (
        <span aria-disabled="true" className={disabledButtonClass}>
          <span aria-hidden="true">‹</span> Anterior
        </span>
      )}

      <span className="text-sm text-zinc-600 sm:hidden dark:text-zinc-400">
        Página {currentPage} de {totalPages}
      </span>

      <ul className="hidden items-center gap-1.5 sm:flex">
        {visiblePages.map((item, index) => {
          if (item === "ellipsis") {
            return (
              <li
                key={`ellipsis-${index}`}
                aria-hidden="true"
                className="px-2 text-sm text-zinc-400 dark:text-zinc-500"
              >
                …
              </li>
            );
          }

          const isActive = item === currentPage;

          return (
            <li key={item}>
              <Link
                href={buildPageHref(item, preservedParams)}
                aria-current={isActive ? "page" : undefined}
                className={
                  isActive
                    ? "inline-flex h-9 min-w-9 items-center justify-center rounded-xl bg-blue-200 px-3 text-sm font-semibold text-blue-950 dark:bg-blue-300 dark:text-zinc-950"
                    : "inline-flex h-9 min-w-9 items-center justify-center rounded-xl border border-zinc-200 px-3 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900"
                }
              >
                {item}
              </Link>
            </li>
          );
        })}
      </ul>

      {hasNext ? (
        <Link
          href={buildPageHref(currentPage + 1, preservedParams)}
          className={navButtonClass}
        >
          Próxima <span aria-hidden="true">›</span>
        </Link>
      ) : (
        <span aria-disabled="true" className={disabledButtonClass}>
          Próxima <span aria-hidden="true">›</span>
        </span>
      )}
    </nav>
  );
}