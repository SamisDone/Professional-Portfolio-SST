/*
 * /mcp on Cloudflare Pages: the one part of the site that is not a file. Pages
 * builds this folder with the deployment and runs it only for this address;
 * see src/lib/mcp.ts for what it does.
 */
import { handleMcp } from "../src/lib/mcp.ts";

export const onRequest = ({ request }: { request: Request }) => handleMcp(request);
