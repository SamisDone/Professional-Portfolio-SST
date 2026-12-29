/**
 * "Decisions" and "From the code" on the three flagship case studies.
 *
 * Every decision, reason and figure comes from the project's own repository:
 * Stocktake's README ("How the integrity works", "Engineering notes") and
 * src/db/migrations.test.ts; OurJob's DECISIONS.md (2026-10-29, 2026-10-30
 * and 2026-12-05) and src/lib/http/ssrf.ts; Bloop's source comments, only
 * from lines Samonwita committed.
 *
 * The snippets are exact copies, kept as text files so nothing is escaped or
 * compiled, and each link is pinned to the commit it was copied from. Bloop's
 * is from Samonwita's own first commit of the file, because a teammate has
 * since edited those lines.
 */
import type { Point } from "./content";
import bloop from "./snippets/bloop.txt?raw";
import ourjob from "./snippets/ourjob.txt?raw";
import stocktake from "./snippets/stocktake.txt?raw";

export type Decisions = {
  points: Point[];
  code: { text: string; caption: string; file: string; href: string };
};

export const decisions: Record<string, Decisions> = {
  stocktake: {
    points: [
      {
        lead: "The total is stored, and the database checks it",
        text: "On hand is kept on the product rather than added up on every read. A trigger refuses any value that is not the sum of the product's ledger lines, so the stored figure cannot drift.",
      },
      {
        lead: "One batch, because there are no transactions to hold open",
        text: "D1 has no interactive transactions, so every multi-step write is one atomic batch and the database makes the final check. If two people take the last of what a customer owes at the same moment, one payment is refused.",
      },
      {
        lead: "A mistake became a test",
        text: "One migration rebuilt the ledger table without an index it needed. It read about 10 million rows against a free allowance of 5 million a day, and the live demo stopped until midnight UTC. A test now fails any migration that would do that again.",
      },
    ],
    code: {
      text: stocktake,
      caption: "The trigger behind the first decision. It runs before any change to a product's on hand.",
      file: "0008_partial_receiving.sql",
      href: "https://github.com/SamisDone/StockTake/blob/a2fbe7b8c3bfdabbfc7982bd59131ca392721c7c/drizzle/0008_partial_receiving.sql#L50-L57",
    },
  },
  ourjob: {
    points: [
      {
        lead: "Copied claims are caught in code, not left to the prompt",
        text: "An early prompt told the model to use the job post's words, and it pasted one of the job's duties into the resume as experience. The prompt now forbids that, and a check rejects any five words in a row shared with the post that bring in a word the person's own bullets never use.",
      },
      {
        lead: "Hacker News posts are read without a model",
        text: "The plan was to send every hiring post to Gemini. A thread has 170 to 380 posts and everyone brings their own key, so one person's quota would have paid for everybody's jobs. The posts follow a loose format, so code splits the first line instead and skips any post that does not say remote.",
      },
      {
        lead: "Addresses are checked as the connection opens",
        text: "The server fetches portfolio and careers pages that people paste in. Checking an address beforehand is not enough, because a domain can point somewhere else a moment later. The check runs inside the connection's own DNS lookup, so a private network address is refused there.",
      },
    ],
    code: {
      text: ourjob,
      caption: "The check behind the first decision. It returns the copied phrase, or null when the bullet is clean.",
      file: "validate.ts",
      href: "https://github.com/SamisDone/OurJob/blob/0715aeab28c8381bfadc55bf741b01d0b8bb0cf3/src/lib/tailor/validate.ts#L75-L86",
    },
  },
  bloop: {
    points: [
      {
        lead: "Only the settled value is announced",
        text: "Holding an arrow key moves the map again and again. Each move replaces the message still waiting, so a screen reader says where you stopped, not every step on the way.",
      },
      {
        lead: "The storm time-lapse announces itself once",
        text: "It shows a new frame every half second, which would flood a screen reader. It says that it has started, then leaves the rest to the sound.",
      },
      {
        lead: "Letter keys work only on the map",
        text: "Screen readers use single letters to move around a page. Bloop's letter shortcuts work only while the map has focus, so the two never clash.",
      },
    ],
    code: {
      text: bloop,
      caption: "The code behind the first decision, from my first version of it. A teammate has since made each message ready for braille displays.",
      file: "Announcer/index.tsx",
      href: "https://github.com/PratikDev/bloop/blob/2994b24f4ddc6b91f459b592fe152a91ad03eee7/src/components/Announcer/index.tsx#L17-L24",
    },
  },
};
