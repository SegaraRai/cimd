import type { APIRoute } from "astro";

export function getStaticPaths() {
  const clients = import.meta.glob<string>("../../../clients/*.json", {
    eager: true,
    query: "?raw",
    import: "default",
  });
  return Object.entries(clients).map(([path, body]) => ({
    params: { name: path.slice(path.lastIndexOf("/") + 1, -5) },
    props: { body },
  }));
}

export const GET: APIRoute<{ body: string }> = ({ props }) =>
  new Response(props.body, {
    headers: {
      "Content-Type": "application/json",
    },
  });
