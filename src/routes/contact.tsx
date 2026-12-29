import { createFileRoute, redirect } from "@tanstack/react-router";

// The site is now one page; contact lives as a section on home.
export const Route = createFileRoute("/contact")({
  beforeLoad: () => {
    throw redirect({ to: "/", hash: "contact" });
  },
});
