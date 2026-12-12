import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "The Grapevine — CRGS School Magazine" }] }),
  component: Index,
});

// The real site is the single static file public/grapevine.html; this only previews it.
function Index() {
  return (
    <iframe
      src="/grapevine.html"
      title="The Grapevine"
      className="fixed inset-0 h-full w-full border-0"
    />
  );
}
