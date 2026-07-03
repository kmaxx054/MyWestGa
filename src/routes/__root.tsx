import {
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRoute,
  useRouter,
} from "@tanstack/react-router";
import type { ReactNode } from "react";

import appCss from "~/styles/app.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "West GA Discovered — Find Local Businesses in West Georgia" },
      {
        name: "description",
        content:
          "Discover the best local businesses across West Georgia — from Carrollton to LaGrange, Kennesaw to Columbus. Restaurants, shops, services, and more.",
      },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      {
        rel: "icon",
        href: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>📍</text></svg>",
      },
    ],
  }),
  notFoundComponent: () => (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-4xl font-bold">Page not found</h1>
      <p className="text-gray-600">The page you're looking for doesn't exist.</p>
      <Link
        to="/"
        className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
      >
        Go home
      </Link>
    </div>
  ),
  component: RootComponent,
});

function RootComponent() {
  return (
    <RootDocument>
      <Outlet />
    </RootDocument>
  );
}

function RootDocument({ children }: { children: ReactNode }) {
  const router = useRouter();
  const isHome = router.state.location.pathname === "/";

  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur-md">
          <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
            <Link
              to="/"
              className="flex items-center gap-2 text-lg font-bold text-indigo-700 hover:text-indigo-800"
            >
              <span className="text-xl">📍</span>
              <span>West GA Discovered</span>
            </Link>
            <div className="flex items-center gap-4 text-sm font-medium">
              <Link
                to="/browse"
                className="text-gray-600 hover:text-gray-900"
                activeProps={{ className: "text-indigo-600 font-semibold" }}
              >
                Browse
              </Link>
              <Link
                to="/add"
                className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
              >
                Add a Business
              </Link>
            </div>
          </nav>
        </header>
        <main>{children}</main>
        {!isHome && (
          <footer className="border-t border-gray-200 bg-gray-50 py-8 text-center text-sm text-gray-500">
            <div className="mx-auto max-w-7xl px-4">
              <p>
                &copy; {new Date().getFullYear()} West GA Discovered — Helping
                you find the best local businesses in West Georgia.
              </p>
              <p className="mt-1">
                <Link to="/" className="underline hover:text-gray-700">
                  Home
                </Link>{" "}
                &middot;{" "}
                <Link to="/browse" className="underline hover:text-gray-700">
                  Browse All
                </Link>{" "}
                &middot;{" "}
                <Link to="/add" className="underline hover:text-gray-700">
                  Add a Business
                </Link>
              </p>
            </div>
          </footer>
        )}
        <Scripts />
      </body>
    </html>
  );
}
