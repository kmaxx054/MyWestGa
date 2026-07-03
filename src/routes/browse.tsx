import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import {
  type Business,
  CATEGORIES,
  CITIES,
  filterBusinesses,
} from "~/lib/businesses";

interface SearchParams {
  q?: string;
  category?: string;
  city?: string;
}

export const Route = createFileRoute("/browse")({
  validateSearch: (search: Record<string, unknown>): SearchParams => ({
    q: typeof search.q === "string" ? search.q : undefined,
    category:
      typeof search.category === "string" ? search.category : undefined,
    city: typeof search.city === "string" ? search.city : undefined,
  }),
  component: Browse,
});

function BusinessCard({ business }: { business: Business }) {
  return (
    <Link
      to="/business/$slug"
      params={{ slug: business.slug }}
      className="group block rounded-xl border border-gray-200 bg-white transition-all hover:border-indigo-300 hover:shadow-lg"
    >
      <div className="p-5">
        <div className="mb-2 flex items-start justify-between gap-2">
          <h3 className="font-semibold text-gray-900 group-hover:text-indigo-700">
            {business.name}
          </h3>
          <div className="flex shrink-0 gap-1">
            {business.premium && (
              <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-700">
                Featured
              </span>
            )}
          </div>
        </div>
        <p className="mb-3 line-clamp-2 text-sm text-gray-600">
          {business.description}
        </p>
        <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <svg
              className="h-3.5 w-3.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
              />
              <path
                d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
              />
            </svg>
            {business.city}, {business.county} County
          </span>
          <span className="rounded-full bg-gray-100 px-2 py-0.5">
            {business.category}
          </span>
        </div>
      </div>
    </Link>
  );
}

function Browse() {
  const navigate = useNavigate();
  const { q, category, city } = Route.useSearch();

  const [searchInput, setSearchInput] = useState(q ?? "");

  const results = filterBusinesses({
    search: q,
    category,
    city,
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate({
      to: "/browse",
      search: {
        q: searchInput.trim() || undefined,
        category,
        city,
      },
    });
  };

  const clearFilters = () => {
    setSearchInput("");
    navigate({ to: "/browse", search: {} });
  };

  const setFilter = (key: keyof SearchParams, value: string | undefined) => {
    navigate({
      to: "/browse",
      search: {
        q: searchInput.trim() || undefined,
        category: key === "category" ? value : category,
        city: key === "city" ? value : city,
      },
    });
  };

  const hasActiveFilters = q || category || city;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Browse Businesses
        </h1>
        <p className="mt-2 text-gray-600">
          Discover local businesses across West Georgia.
        </p>
      </div>

      {/* Search & Filters */}
      <div className="mb-8 space-y-4">
        {/* Search Bar */}
        <form onSubmit={handleSearch} className="flex gap-3">
          <div className="relative flex-1">
            <svg
              className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
              />
            </svg>
            <input
              type="text"
              placeholder="Search businesses..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-11 pr-4 text-sm shadow-sm placeholder:text-gray-400 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
            />
          </div>
          <button
            type="submit"
            className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Search
          </button>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50"
            >
              Clear
            </button>
          )}
        </form>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-3">
          {/* Category Filter */}
          <select
            value={category ?? ""}
            onChange={(e) =>
              setFilter("category", e.target.value || undefined)
            }
            className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 shadow-sm focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
          >
            <option value="">All Categories</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          {/* City Filter */}
          <select
            value={city ?? ""}
            onChange={(e) => setFilter("city", e.target.value || undefined)}
            className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 shadow-sm focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
          >
            <option value="">All Cities</option>
            {CITIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Results */}
      <div>
        <p className="mb-4 text-sm text-gray-500">
          {results.length}{" "}
          {results.length === 1 ? "business" : "businesses"} found
          {q && (
            <>
              {" "}for "<span className="font-medium">{q}</span>"
            </>
          )}
          {category && (
            <>
              {" "}in <span className="font-medium">{category}</span>
            </>
          )}
          {city && (
            <>
              {" "}in <span className="font-medium">{city}</span>
            </>
          )}
        </p>

        {results.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((b) => (
              <BusinessCard key={b.id} business={b} />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border-2 border-dashed border-gray-300 py-16 text-center">
            <svg
              className="mx-auto h-12 w-12 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
              />
            </svg>
            <h3 className="mt-4 text-lg font-medium text-gray-900">
              No businesses found
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Try adjusting your filters or search terms.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-4 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
