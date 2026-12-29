import { createFileRoute, redirect } from "@tanstack/react-router";

// The site is now one page; the work list lives as a section on home.
// Individual case studies remain at /projects/$slug.
export const Route = createFileRoute("/projects/")({
  beforeLoad: () => {
    throw redirect({ to: "/", hash: "work" });
  },
});
