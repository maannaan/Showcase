import Typesense from "typesense";

export function getTypesenseClient() {
  const host = process.env.TYPESENSE_HOST;
  if (!host) return null;
  return new Typesense.Client({
    nodes: [{ host, port: Number(process.env.TYPESENSE_PORT || 8108), protocol: "http" }],
    apiKey: process.env.TYPESENSE_API_KEY || "showcase-key",
    connectionTimeoutSeconds: 2,
  });
}
