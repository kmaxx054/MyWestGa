import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { getBusinessBySlug, businesses } from "~/lib/businesses";

export const Route = createFileRoute("/business/$slug")({
  loader: ({ params }) => {
    const business = getBusinessBySlug(params.slug);
    if (!business) throw notFound();
    return business;
  },
  component: BusinessDetail,
  errorComponent: () => (
    <div className="flex min-h-[60dvh] flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-4xl font-bold">Business not found</h1>
      <p className="text-gray-600">
        The business you're looking for doesn't exist or may have been removed.
      </p>
      <Link
        to="/browse"
        className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
      >
        Browse all businesses
      </Link>
    </div>
  ),
});

function BusinessDetail() {
  const business = Route.useLoaderData();

  // Get nearby businesses (same city, different slug)
  const nearby = businesses.filter(
    (b) => b.city === business.city && b.slug !== business.slug,
  );

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav className="mb-6 text-sm text-gray-500">
        <Link to="/" className="hover:text-indigo-600">
          Home
        </Link>
        <span className="mx-2">/</span>
        <Link to="/browse" className="hover:text-indigo-600">
          Browse
        </Link>
        <span className="mx-2">/</span>
        <Link
          to="/browse"
          search={{ category: business.category }}
          className="hover:text-indigo-600"
        >
          {business.category}
        </Link>
        <span className="mx-2">/</span>
        <span className="text-gray-900">{business.name}</span>
      </nav>

      {/* Header */}
      <div className="mb-8">
        <div className="mb-2 flex flex-wrap items-center gap-3">
          <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            {business.name}
          </h1>
          {business.premium && (
            <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-700">
              Premium Listing
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600">
          <span className="flex items-center gap-1">
            <svg
              className="h-4 w-4"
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
          <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-xs font-medium text-indigo-700">
            {business.category}
          </span>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid gap-8 lg:grid-cols-3">
        {/* Left Column — Description */}
        <div className="lg:col-span-2">
          <section className="mb-8">
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              About
            </h2>
            <p className="text-gray-700 leading-relaxed">
              {business.description}
            </p>
          </section>

          {/* Tags */}
          <section className="mb-8">
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              Tags
            </h2>
            <div className="flex flex-wrap gap-2">
              {business.tags.map((tag) => (
                <Link
                  key={tag}
                  to="/browse"
                  search={{ q: tag }}
                  className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700 hover:bg-indigo-100 hover:text-indigo-700"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column — Details Card */}
        <div>
          <div className="sticky top-24 rounded-xl border border-gray-200 bg-gray-50 p-6">
            <h3 className="mb-4 text-lg font-semibold text-gray-900">
              Contact & Info
            </h3>

            <div className="space-y-4">
              {/* Address */}
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
                  Address
                </p>
                <p className="mt-1 text-sm text-gray-900">
                  {business.address}
                </p>
              </div>

              {/* Phone */}
              {business.phone && (
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
                    Phone
                  </p>
                  <a
                    href={`tel:${business.phone}`}
                    className="mt-1 block text-sm text-indigo-600 hover:text-indigo-800"
                  >
                    {business.phone}
                  </a>
                </div>
              )}

              {/* Website */}
              {business.website && (
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
                    Website
                  </p>
                  <a
                    href={business.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block text-sm text-indigo-600 hover:text-indigo-800"
                  >
                    {business.website.replace(/^https?:\/\//, "")}
                    <span className="ml-1">↗</span>
                  </a>
                </div>
              )}

              {/* Hours */}
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
                  Hours
                </p>
                <p className="mt-1 text-sm text-gray-900">{business.hours}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Nearby Businesses */}
      {nearby.length > 0 && (
        <section className="mt-12 border-t border-gray-200 pt-8">
          <h2 className="mb-6 text-xl font-semibold text-gray-900">
            More in {business.city}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {nearby.slice(0, 3).map((b) => (
              <Link
                key={b.id}
                to="/business/$slug"
                params={{ slug: b.slug }}
                className="rounded-xl border border-gray-200 bg-white p-4 transition-all hover:border-indigo-300 hover:shadow-md"
              >
                <h3 className="font-semibold text-gray-900 group-hover:text-indigo-700">
                  {b.name}
                </h3>
                <p className="mt-1 text-sm text-gray-500">{b.category}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
