/**
 * "Decisions" and "From the code" on the six case studies that lead /work.
 *
 * Every decision, reason and figure comes from the project's own repository:
 * Stocktake's README ("How the integrity works", "Engineering notes") and
 * src/db/migrations.test.ts; OurJob's DECISIONS.md (2026-10-29, 2026-10-30
 * and 2026-12-05) and src/lib/http/ssrf.ts; Bloop's source comments, only
 * from lines Samonwita committed; RIPHours' background/worker.js and
 * popup/popup.js; Kaker Theng's README, backend/app/jobs.py and ink.py;
 * Fileverge's README ("How files are compared") and crates/engine.
 *
 * The snippets are exact copies (less any shared indentation), kept as text files so nothing is escaped or
 * compiled, and each link is pinned to the commit it was copied from. Bloop's
 * is from Samonwita's own first commit of the file, because a teammate has
 * since edited those lines.
 */
import type { Point } from "./content";
import bloop from "./snippets/bloop.txt?raw";
import fileverge from "./snippets/fileverge.txt?raw";
import kakertheng from "./snippets/kakertheng.txt?raw";
import ourjob from "./snippets/ourjob.txt?raw";
import riphours from "./snippets/riphours.txt?raw";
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
  riphours: {
    points: [
      {
        lead: "The clock stops a minute after you do",
        text: "Chrome shuts an extension's background code down whenever it likes, and computers go to sleep. Time is only counted up to a minute after your last activity, so an hour with the lid closed is never added to a site later.",
      },
      {
        lead: "Every change waits its turn",
        text: "Two tabs can report at the same moment. All changes go through one queue, and the time counted is saved together with the moment it was counted to. If Chrome stops the extension between two saves, no second is counted twice.",
      },
      {
        lead: "Loosening a limit is slow on purpose",
        text: "Raising or removing a limit means typing out a full sentence by hand, with pasting turned off. Capitals and spacing are forgiven, but every word has to be there.",
      },
    ],
    code: {
      text: riphours,
      caption: "The start of the function behind the first decision. Everything the extension counts goes through it.",
      file: "worker.js",
      href: "https://github.com/SamisDone/RIPHours/blob/d3b9f5be6cbedb1508571cda396b043fb304ec87/extension/background/worker.js#L165-L176",
    },
  },
  kakertheng: {
    points: [
      {
        lead: "Ink is found by darkness, not colour",
        text: "The sheet has pale printed letters to write over. Telling them from ink by colour would fail on a black-and-white print or a photocopy, so each photo is measured for how dark its own printed guides and the person's own pen are, and the line is drawn between the two.",
      },
      {
        lead: "One heavy job at a time",
        text: "The server is a free one with a tenth of a CPU and 512 MB of memory, and two photos at once could take it down. Up to five people wait in a line, and each one sees how many are ahead and roughly how long it will take.",
      },
      {
        lead: "Photos and downloads go first",
        text: "The preview is rebuilt while you draw. Someone waiting on a photo or their finished font should not have to wait behind it, so previews go last.",
      },
    ],
    code: {
      text: kakertheng,
      caption: "The line behind the second and third decisions. A full line refuses new work instead of slowing everyone down.",
      file: "jobs.py",
      href: "https://github.com/SamisDone/Kaker-Theng/blob/955c3de7fd3b2c7303e2a2d654a3cfd46cae7a8e/backend/app/jobs.py#L63-L76",
    },
  },
  fileverge: {
    points: [
      {
        lead: "A file that changes while it is read is never called identical",
        text: "Its size and date are checked before and after reading. If either moved, the result is unable to compare, with the reason, because the bytes read may never have existed together on disk.",
      },
      {
        lead: "Dates are a note, never the verdict",
        text: "A copy often carries a new date, and FAT32 drives only store times to the nearest two seconds. A different date is shown as a note beside an identical file. Only the contents decide.",
      },
      {
        lead: "Unreadable is not the same as missing",
        text: "If a folder on one side cannot be opened, the files opposite it might be there or might not. They are marked unable to compare, not missing, so nobody deletes the only copy of something on a guess.",
      },
    ],
    code: {
      text: fileverge,
      caption: "The check behind the first decision. It runs before a file is read and again after.",
      file: "hash.rs",
      href: "https://github.com/SamisDone/Fileverge/blob/c1ece448664a8d5ab62cf044539b519226672ae7/crates/engine/src/hash.rs#L72-L78",
    },
  },
};
