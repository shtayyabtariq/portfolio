import { createFileRoute, redirect } from "@tanstack/react-router";

// The site is now one page; experience lives as a section on home.
export const Route = createFileRoute("/experience")({
  beforeLoad: () => {
    throw redirect({ to: "/", hash: "experience" });
  },
});
