import { createFileRoute, redirect } from "@tanstack/react-router";

// The site is now one page; /about lives as a section on home.
export const Route = createFileRoute("/about")({
  beforeLoad: () => {
    throw redirect({ to: "/", hash: "about" });
  },
});
