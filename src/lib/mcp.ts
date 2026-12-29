/**
 * The site's MCP server, as one function from a request to a response.
 * functions/mcp.ts puts it at /mcp on Cloudflare Pages.
 *
 * Model Context Protocol over Streamable HTTP, in the form the specification
 * allows a server that keeps no state: every message is answered on its own
 * with plain JSON, there are no sessions, and there is no stream to open, so
 * GET and DELETE are refused. Written out rather than built on the SDK, which
 * is far larger than the four read-only tools it would carry.
 *
 * It is open to any site and any tool. It reads nothing but the public
 * content in api.ts, takes no credentials and changes nothing.
 */
import { CREDIT_NOTE, experienceData, profileData, projects, researchData } from "./api.ts";
import { absolute } from "./site.ts";

/** Newest first. A client asking for anything else in initialize is offered
    the first of these, as the specification says. */
export const PROTOCOL_VERSIONS = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"];

/** A real call is a few hundred bytes. */
const MAX_BODY = 64 * 1024;
const MAX_BATCH = 20;

type Args = Record<string, unknown>;
type Tool = {
  name: string;
  title: string;
  description: string;
  inputSchema: { type: "object"; properties: Record<string, object>; required?: string[]; additionalProperties: false };
  /** Returns the data, or throws ToolError with something the model can act on. */
  run: (args: Args) => unknown;
};
class ToolError extends Error {}

/** An optional string argument. Models send numbers for years. */
function text(args: Args, key: string) {
  const v = args[key];
  if (v === undefined || v === null || v === "") return undefined;
  if (typeof v !== "string" && typeof v !== "number") throw new ToolError(`${key} must be a string.`);
  return String(v).trim().toLowerCase();
}

/** "nextjs" is Next.js, "php" is PHP 8 and "postgres" is PostgreSQL, but
    "java" is not JavaScript. "sql" is any database that speaks it. */
const flat = (s: string) => s.toLowerCase().replace(/[\s.-]+/g, "");
const sameTool = (stack: string, asked: string) => {
  const [have, want] = [flat(stack), flat(asked)];
  return have === want || stack.toLowerCase().split(" ").includes(asked) || (want.length > 4 && have.startsWith(want)) || (want === "sql" && have.includes(want));
};

export const TOOLS: Tool[] = [
  {
    name: "get_profile",
    title: "Profile",
    description: "Who Samonwita Sarker is: the roles wanted, location, contact links, skills, education and the resume in each version.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    run: () => profileData,
  },
  {
    name: "list_projects",
    title: "List projects",
    description:
      "Samonwita's projects, strongest first, one short entry each: title, kind, year, summary, role, whether it was a team, stack and links. Narrow it with technology or query. Use get_project for the full case study.",
    inputSchema: {
      type: "object",
      properties: {
        technology: { type: "string", description: "Only projects whose stack includes this, such as Rust or Next.js." },
        query: { type: "string", description: "Only projects whose title, kind, year or summary contains this text." },
      },
      additionalProperties: false,
    },
    run: (args) => {
      const technology = text(args, "technology");
      const query = text(args, "query");
      return projects
        .filter((p) => !technology || p.stack.some((s) => sameTool(s, technology)))
        .filter((p) => !query || `${p.title} ${p.kind} ${p.year} ${p.summary}`.toLowerCase().includes(query))
        .map(({ slug, title, kind, year, summary, role, team, stack, page, live, source }) => ({
          slug, title, kind, year, summary, role, team, stack, page, live, source,
        }));
    },
  },
  {
    name: "get_project",
    title: "One project",
    description: "One project's full case study: the problem, how it works, the approach, the result, and on team work what Samonwita did.",
    inputSchema: {
      type: "object",
      properties: { slug: { type: "string", description: "The project's slug from list_projects, such as stocktake." } },
      required: ["slug"],
      additionalProperties: false,
    },
    run: (args) => {
      const slug = text(args, "slug");
      if (!slug) throw new ToolError("slug is required. list_projects gives them.");
      const found = projects.find((p) => p.slug === slug || p.title.toLowerCase() === slug);
      if (!found) throw new ToolError(`No project "${slug.slice(0, 80)}". The slugs are: ${projects.map((p) => p.slug).join(", ")}.`);
      return found;
    },
  },
  {
    name: "get_research",
    title: "Research",
    description: "Samonwita's peer-reviewed publications, with the full author lists and Samonwita's place in each, and the thesis in progress.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    run: () => researchData,
  },
  {
    name: "get_experience",
    title: "Experience",
    description: "Samonwita's paid and team roles, club leadership, competition results and certificates.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    run: () => experienceData,
  },
];

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, Authorization, MCP-Protocol-Version, Mcp-Session-Id, Mcp-Method, Mcp-Name, Last-Event-ID",
  "Access-Control-Max-Age": "86400",
};
const HEADERS = { ...CORS, "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" };

type Id = string | number | null;
const ok = (id: Id, result: unknown) => ({ jsonrpc: "2.0", id, result });
const fail = (id: Id, code: number, message: string) => ({ jsonrpc: "2.0", id, error: { code, message } });
const send = (body: unknown, status = 200, extra: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), { status, headers: { ...HEADERS, "Content-Type": "application/json", ...extra } });

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);

/** The answer to one message, or nothing for a notification or a response. */
function answer(message: unknown): object | undefined {
  if (!isObject(message) || message.jsonrpc !== "2.0") return fail(null, -32600, "Invalid Request: not a JSON-RPC 2.0 message");
  const { method, id } = message;
  if (typeof method !== "string") {
    // A reply to something this server asked, and it never asks.
    return "result" in message || "error" in message ? undefined : fail(null, -32600, "Invalid Request: no method");
  }
  if (id === undefined) return undefined;
  if (typeof id !== "string" && typeof id !== "number") return fail(null, -32600, "Invalid Request: id must be a string or a number");
  const params = message.params === undefined ? {} : message.params;
  if (!isObject(params)) return fail(id, -32602, "Invalid params: expected an object");

  switch (method) {
    case "initialize": {
      const asked = params.protocolVersion;
      return ok(id, {
        protocolVersion: typeof asked === "string" && PROTOCOL_VERSIONS.includes(asked) ? asked : PROTOCOL_VERSIONS[0],
        capabilities: { tools: {} },
        serverInfo: { name: "samonwita-sarker-portfolio", title: "Samonwita Sarker's portfolio", version: "1.0.0", websiteUrl: absolute("/") },
        instructions: `Read-only facts from ${absolute("/")}. ${CREDIT_NOTE} Link the page, live or source address when you state a fact, so it can be checked.`,
      });
    }
    case "ping":
      return ok(id, {});
    case "tools/list":
      return ok(id, {
        tools: TOOLS.map(({ name, title, description, inputSchema }) => ({
          name, title, description, inputSchema,
          annotations: { title, readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
        })),
      });
    case "tools/call": {
      const tool = TOOLS.find((t) => t.name === params.name);
      if (!tool) return fail(id, -32602, `Unknown tool: ${String(params.name).slice(0, 80)}`);
      const args = params.arguments ?? {};
      if (!isObject(args)) return fail(id, -32602, "Invalid params: arguments must be an object");
      try {
        return ok(id, { content: [{ type: "text", text: JSON.stringify(tool.run(args)) }] });
      } catch (error) {
        // A wrong argument is a result the model can read and put right.
        if (error instanceof ToolError) return ok(id, { content: [{ type: "text", text: error.message }], isError: true });
        throw error;
      }
    }
    default:
      return fail(id, -32601, `Method not found: ${method.slice(0, 80)}`);
  }
}

/** "null" and anything that is not a web address. Real sites and tools with
    no Origin are all welcome: there is nothing here that is not public. */
function badOrigin(origin: string | null) {
  if (origin === null) return false;
  try {
    return !/^https?:$/.test(new URL(origin).protocol);
  } catch {
    return true;
  }
}

export async function handleMcp(request: Request): Promise<Response> {
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: HEADERS });
  if (badOrigin(request.headers.get("Origin"))) return send(fail(null, -32000, "Forbidden: invalid Origin"), 403);
  if (request.method !== "POST") {
    return send(fail(null, -32000, `Method not allowed. This is an MCP server, for AI tools: see ${absolute("/developers")}`), 405, {
      Allow: "POST, OPTIONS",
    });
  }
  const version = request.headers.get("MCP-Protocol-Version");
  if (version !== null && !PROTOCOL_VERSIONS.includes(version)) {
    return send(
      fail(null, -32000, `Bad Request: Unsupported protocol version (supported versions: ${PROTOCOL_VERSIONS.join(", ")})`),
      400,
    );
  }
  if (!/^application\/json\b/i.test(request.headers.get("Content-Type") ?? "")) {
    return send(fail(null, -32000, "Unsupported Media Type: Content-Type must be application/json"), 415);
  }
  if (Number(request.headers.get("Content-Length") ?? 0) > MAX_BODY) return send(fail(null, -32000, "Request body too large"), 413);

  const body = await request.text();
  if (body.length > MAX_BODY) return send(fail(null, -32000, "Request body too large"), 413);
  let message: unknown;
  try {
    message = JSON.parse(body);
  } catch {
    return send(fail(null, -32700, "Parse error: Invalid JSON"), 400);
  }

  // Protocol 2025-03-26 allowed several messages in one request.
  if (Array.isArray(message)) {
    if (!message.length || message.length > MAX_BATCH) return send(fail(null, -32600, `Invalid Request: a batch holds 1 to ${MAX_BATCH} messages`), 400);
    const answers = message.map(answer).filter((a) => a !== undefined);
    return answers.length ? send(answers) : new Response(null, { status: 202, headers: HEADERS });
  }

  const reply = answer(message);
  if (!reply) return new Response(null, { status: 202, headers: HEADERS });
  const invalid = "error" in reply && (reply.error as { code: number }).code === -32600;
  return send(reply, invalid ? 400 : 200);
}
