import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Grapevine — CRGS School Magazine" },
      {
        name: "description",
        content:
          "Read The Grapevine, the e-magazine written, designed and edited by students in Years 7–11 at Colchester Royal Grammar School.",
      },
      { property: "og:title", content: "The Grapevine — CRGS School Magazine" },
      {
        property: "og:description",
        content:
          "Flip through the school magazine written by Years 7–11 of Colchester Royal Grammar School.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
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
