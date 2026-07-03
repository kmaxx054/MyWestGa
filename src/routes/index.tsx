import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import {
  type Business,
  businesses,
  CATEGORIES,
  getFeaturedBusinesses,
  getPremiumBusinesses,
} from "~/lib/businesses";

export const Route = createFileRoute("/")({
  component: Home,
});

function BusinessCard({
  business,
  featured,
}: {
  business: Business;
  featured?: boolean;
}) {
  return (
    <Link
      to="/business/$slug"
      params={{ slug: business.slug }}
      className={`group block rounded-xl border transition-all hover:shadow-lg ${
        featured
          ? "border-indigo-200 bg-indigo-50 hover:border-indigo-300"
          : "border-gray-200 bg-white hover:border-gray-300"
      }`}
    >
      <div className="p-5">
        <div className="mb-2 flex items-start justify-between gap-2">
          <h3 className="font-semibold text-gray-900 group-hover:text-indigo-700">
            {business.name}
          </h3>
          {business.premium && (
            <span className="shrink-0 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-700">
              Featured
            </span>
          )}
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
            {business.city}
          </span>
          <span className="flex items-center gap-1 rounded-full bg-gray-100 px-2 py-0.5">
            {business.category}
          </span>
          {business.website && (
            <span className="flex items-center gap-1 text-indigo-600">
              <svg
                className="h-3.5 w-3.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m9.86-2.14a4.5 4.5 0 00-5.996-5.24l-4.004 1.71a6 6 0 00-1.048 10.674"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                />
              </svg>
              Website
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}

function Home() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const featured = getFeaturedBusinesses();
  const premium = getPremiumBusinesses();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate({
        to: "/browse",
        search: { q: searchQuery.trim() },
      });
    } else {
      navigate({ to: "/browse" });
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-indigo-50 to-white px-6 pb-20 pt-16 sm:pb-24 sm:pt-20">
        <div className="mx-auto max-w-7xl text-center">
          <span className="mb-4 inline-block rounded-full bg-indigo-100 px-3 py-1 text-sm font-medium text-indigo-700">
            Discover West Georgia
          </span>
          <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Find the best local businesses across{" "}
            <span className="text-indigo-700">West Georgia</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600 sm:text-xl">
            From barbecue joints in Carrollton to boutiques in Kennesaw — discover
            and support the independent businesses that make our communities great.
          </p>

          {/* Search Bar */}
          <form
            onSubmit={handleSearch}
            className="mx-auto mt-8 flex max-w-2xl items-center gap-3"
          >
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
                placeholder="Search businesses, categories, or cities..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-gray-300 bg-white py-3.5 pl-12 pr-4 text-base shadow-sm placeholder:text-gray-400 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
              />
            </div>
            <button
              type="submit"
              className="rounded-xl bg-indigo-600 px-6 py-3.5 text-base font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              Search
            </button>
          </form>

          {/* Category Quick Links */}
          <div className="mx-auto mt-8 flex max-w-3xl flex-wrap justify-center gap-2">
            {CATEGORIES.slice(0, 6).map((cat) => (
              <Link
                key={cat}
                to="/browse"
                search={{ category: cat }}
                className="rounded-full border border-gray-200 bg-white px-4 py-1.5 text-sm text-gray-700 shadow-sm hover:border-indigo-300 hover:text-indigo-700"
              >
                {cat}
              </Link>
            ))}
            <Link
              to="/browse"
              className="rounded-full border border-gray-200 bg-white px-4 py-1.5 text-sm text-gray-500 shadow-sm hover:border-indigo-300 hover:text-indigo-700"
            >
              All Categories
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-y border-gray-200 bg-white py-6">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-center justify-center gap-8 text-center sm:gap-16">
            <div>
              <p className="text-2xl font-bold text-indigo-700">
                {businesses.length}
              </p>
              <p className="text-sm text-gray-500">Businesses Listed</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-indigo-700">
                {getCities().length}
              </p>
              <p className="text-sm text-gray-500">Cities Covered</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-indigo-700">
                {CATEGORIES.length}
              </p>
              <p className="text-sm text-gray-500">Categories</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-indigo-700">
                {premium.length}
              </p>
              <p className="text-sm text-gray-500">Premium Listings</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Listings */}
      {featured.length > 0 && (
        <section className="bg-white px-6 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                Featured Businesses
              </h2>
              <p className="mt-2 text-gray-600">
                Hand-picked local favorites worth checking out.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((b) => (
                <BusinessCard key={b.id} business={b} featured />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Browse All CTA */}
      <section className="bg-indigo-700 px-6 py-16 text-center text-white sm:py-20">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Know a great local business?
          </h2>
          <p className="mt-3 text-indigo-100">
            Help us grow the directory! Add your favorite spots or claim your own
            business listing.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link
              to="/browse"
              className="rounded-xl bg-white px-6 py-3 font-medium text-indigo-700 shadow-sm hover:bg-indigo-50"
            >
              Browse All Businesses
            </Link>
            <Link
              to="/add"
              className="rounded-xl border border-indigo-400 px-6 py-3 font-medium text-white hover:bg-indigo-600"
            >
              Add a Business
            </Link>
          </div>
        </div>
      </section>

      {/* Footer for Homepage */}
      <footer className="bg-white py-8 text-center text-sm text-gray-500">
        <p>
          &copy; {new Date().getFullYear()} West GA Discovered — Helping you find
          the best local businesses in West Georgia.
        </p>
      </footer>
    </div>
  );
}

function getCities() {
  const businessList = businesses;
  const unique = new Set(businessList.map((b) => b.city));
  return [...unique].sort();
}
