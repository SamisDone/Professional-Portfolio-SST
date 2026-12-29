import type { ReactNode } from "react";
import { ENDPOINTS, MCP_PATH, OPENAPI_PATH } from "../lib/api";
import { TOOLS } from "../lib/mcp";
import { absolute } from "../lib/site";
import DecodeText from "./DecodeText";
import { TextLink } from "./ui";

const MCP_URL = absolute(MCP_PATH);

const CURL = `curl ${absolute("/api/v1/projects.json")}`;
const CLAUDE_CODE = `claude mcp add --transport http samonwita ${MCP_URL}`;
const CONFIG = JSON.stringify({ mcpServers: { samonwita: { type: "http", url: MCP_URL } } }, null, 2);

const Code = ({ children }: { children: ReactNode }) => <code className="code-inline">{children}</code>;

function Sample({ label, children }: { label: string; children: string }) {
  return (
    <pre tabIndex={0} role="region" aria-label={label} className="code-sample">
      <code>{children}</code>
    </pre>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="grid gap-4 border-t-2 border-ink py-6 lg:grid-cols-12 lg:gap-8">
      <h2 id={id} className="t-h3 lg:col-span-3">
        {title}
      </h2>
      <div className="flex min-w-0 flex-col gap-4 lg:col-span-9">{children}</div>
    </section>
  );
}

/** A name on the left and what it is on the right, ruled like a ledger. */
function Rows({ rows }: { rows: { key: string; name: ReactNode; what: string }[] }) {
  return (
    <dl className="m-0">
      {rows.map((r) => (
        <div key={r.key} className="tint-row grid gap-1 border-t border-ink py-3 last:border-b sm:grid-cols-12 sm:gap-6">
          <dt className="t-body m-0 min-w-0 sm:col-span-5">{r.name}</dt>
          <dd className="t-body m-0 min-w-0 sm:col-span-7">{r.what}</dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * The Developers page. The endpoints and the tools are read from the modules
 * that serve them, so this page cannot list one that is not there.
 */
export default function Developers() {
  return (
    <>
      <section className="shell tier-a">
        <DecodeText tabIndex={-1} className="t-h1 band">
          For developers.
        </DecodeText>
        <p className="t-lead mt-4 max-w-[56ch]">
          Everything on this site is also data. A script can read it as JSON, and an AI tool can look things up through an MCP server.
          Both are read-only and need no key.
        </p>
      </section>

      <div className="shell tier-b">
        <Section id="json" title="JSON files">
          <p className="t-body m-0 max-w-measure">
            Each file holds one object with a <Code>data</Code> key. They are written from the same source as the pages every time the
            site is built, and any website may fetch them.
          </p>
          <Rows
            rows={ENDPOINTS.map((e) => ({
              key: e.path,
              name: (
                <TextLink href={e.path} label={`${e.path}, JSON`}>
                  <Code>{e.path}</Code>
                </TextLink>
              ),
              what: `${e.what}.`,
            }))}
          />
          <Sample label="Example request">{CURL}</Sample>
          <p className="t-body m-0 max-w-measure">
            <TextLink href={OPENAPI_PATH}>The OpenAPI 3.1 description</TextLink> has the shape of every field. If a field is ever renamed
            or removed, the <Code>v1</Code> in the address changes with it.
          </p>
        </Section>

        <Section id="mcp" title="MCP server">
          <p className="t-body m-0 max-w-measure">
            The{" "}
            <TextLink href="https://modelcontextprotocol.io/">Model Context Protocol</TextLink> lets an AI tool call these as functions, so it
            can answer a question about my work from the source instead of guessing. The address is <Code>{MCP_URL}</Code>, over
            Streamable HTTP.
          </p>
          <Rows rows={TOOLS.map((t) => ({ key: t.name, name: <Code>{t.name}</Code>, what: t.description }))} />
          <p className="t-body m-0">In Claude Code, add it with one command:</p>
          <Sample label="Claude Code command">{CLAUDE_CODE}</Sample>
          <p className="t-body m-0">Many other tools take it in their MCP settings file:</p>
          <Sample label="MCP settings">{CONFIG}</Sample>
        </Section>

        <Section id="credit" title="Please keep the credit right">
          <p className="t-body m-0 max-w-measure">
            Some of these projects were built by a team. Where <Code>team</Code> is true, <Code>role</Code> and <Code>myPart</Code> say what
            I did. If you repeat any of it, please keep that distinction.
          </p>
          <p className="t-body m-0 max-w-measure">
            There is also <TextLink href="/llms.txt">llms.txt</TextLink>, the whole site in one short text file, and{" "}
            <TextLink to="/privacy">the privacy page</TextLink> says what happens to requests.
          </p>
        </Section>
      </div>
    </>
  );
}
