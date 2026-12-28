import { Link } from "@tanstack/react-router";
import { Shell } from "@/components/shell";

export function NotFound() {
  return (
    <Shell>
      <section className="page frame">
        <h1>This page doesn’t exist</h1>
        <p className="lede">
          The link may be old or mistyped. The projects are a good place to start.
        </p>
        <div className="actions">
          <Link to="/projects" className="btn btn-primary">
            See all projects
          </Link>
          <Link to="/" className="btn btn-ghost">
            Go to the homepage
          </Link>
        </div>
      </section>
    </Shell>
  );
}
