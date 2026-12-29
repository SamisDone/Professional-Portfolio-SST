# Samonwita Sarker

Dhaka & Chattogram, Bangladesh (open to remote roles) | +8801602088135 | [sarker.samonwita@gmail.com](mailto:sarker.samonwita@gmail.com)  
[LinkedIn](https://www.linkedin.com/in/samonwita-sarker-a87737262/) | [github.com/SamisDone](https://github.com/SamisDone) | [samonwitasarker.pages.dev](https://samonwitasarker.pages.dev/)

Full-stack engineer building LLM-backed products end to end: React and Next.js front ends, Node.js and Python back ends, and the guardrails, evaluation and data pipelines around the model.

## Education

### Chittagong University of Engineering and Technology (CUET)

B.Sc. in Computer Science and Engineering; CGPA: 3.51/4.00 (latest term: 3.85) | Chattogram, Bangladesh | 2023 to 2027 (Expected)

## Technical Skills

- **Languages**: TypeScript, JavaScript, Python, Rust, C++, Java, C, PHP, SQL
- **Tools**: Git, Docker, Linux, LaTeX
- **Full-Stack**: React, Next.js, Tailwind CSS, Node.js, Django, FastAPI, Celery, Bun, REST APIs, system integrations, asynchronous workflows, PostgreSQL, SQLite, Redis, Cloudflare Workers
- **AI Engineering**: LLM integration (Gemini API, Workers AI), tool calling, structured outputs and guardrails, agent evaluation, RAG data pipelines, PyTorch, Hugging Face Transformers, NLP, multimodal deep learning, scikit-learn, SHAP

## Experience

### BdREN Innovation (Cortex)

Team Lead, Crawler Team (3-Week Industrial Attachment) | [GitHub](https://github.com/BdREN-Innovation/Cortex) | Bangladesh | Sep 2026

- Led the five-person crawler team for Cortex, a **RAG assistant** that crawls a website into a vector database and answers questions with citations; split the work into owned portions and took it through review.
- Built the CUET scraper in **Python** (JSON API first, headless-browser fallback, 26-check verification), capturing **735 documents, 382 faculty profiles, and 1,106 linked files** with source provenance.

### Fleet AI, Inc.

AI Evaluation Contractor | Remote | May 2026 to Aug 2026

- Authored **70+ long-horizon agentic AI evaluation tasks** across simulated enterprise environments.
- QA-reviewed peers' tasks for rubric coverage, action counts, ambiguity, and project-rule compliance.

### Freelance Web Developer

Clients: [Fast Lane Financials](https://fast-lane-financials.qn-ef.workers.dev/) | [PIERRA](https://pierrafinal.vercel.app/) | Canada (Remote) | 2025 to 2026

- **Fast Lane Financials** (2026): built a bilingual landing page for financial education plans in **React and TypeScript**; the build fails if a French text is missing.
- **PIERRA** (2025): shipped a bilingual (EN/FR) site for an exterior design firm, brief to launch, in **Next.js and Tailwind CSS**, with copy in one typed dictionary and French hand-written over machine translation where the wording matters.

## Projects

### Stocktake: Inventory App with an AI Assistant (Solo)

*Next.js, Cloudflare D1, Workers AI* | 2026 | [Live](https://stocktake.web-applications.workers.dev/) | [GitHub](https://github.com/SamisDone/StockTake)

- Rebuilt my PHP course project from the schema up. In the original, stock on hand was a number any screen could overwrite, so after a few months nobody could say why a count was what it was.
- Made every sale, receipt, return, write-off and count a signed line in an **append-only ledger**, with on hand only a cached total of it. The rules are **SQLite triggers**, so no app bug or hand-written query can get round them; a mistake is fixed by a reversing line, never an edit.
- Built **Ask**, a streamed LLM assistant that answers through **nine typed, read-only tools**: the model never writes SQL and links only to records the tools returned, so it is safe to hand to staff. An order it proposes is saved by a person, through the same checks as the rest of the app.
- **495 tests** run the real migrations, one for each ledger rule; every push to main migrates the database and deploys. Every screen works in English and Bangla.

### OurJob: Job Search and Resume Tailoring (Solo)

*Next.js, PostgreSQL, Drizzle, Gemini API* | 2026 | [Live](https://ourjob-kappa.vercel.app/) | [GitHub](https://github.com/SamisDone/OurJob)

- Tailors a resume to each pasted job post and lists fresh remote jobs every morning. Asked to tailor a resume, an LLM pastes the job's requirements in as experience you do not have, so here **the model writes and code decides**.
- A deterministic matcher splits the job's keywords into what the profile proves and what it lacks. A **validator** checks every rewritten bullet against the profile items it cites: each number and tool must come from them, and a missing keyword may not appear. Failing bullets go back to Gemini twice, then fall back to the original wording; every LLM output is checked with Zod.
- A daily **GitHub Actions** run reads about 130 companies' own job boards (Greenhouse, Lever, Ashby and three more) and remote job boards, keeps the last 7 days' posts open to where you live, and scores each against the profile. Each user brings their own Gemini key, stored encrypted.
- A public demo needs no account. **597 unit and 69 end-to-end tests** run in CI on every push, and axe finds no WCAG 2.2 AA violations on any page.

### Holdfast: Partner Ordering API (Solo)

*Django, Next.js, PostgreSQL, Celery, Redis, Docker* | 2026 | [Live](https://p01--holdfast--vt7f976qdfrm.code.run/) | [GitHub](https://github.com/SamisDone/holdfast)

- A REST API and **Next.js** site for a company's partners to order its stock. Checking stock and then saving lets simultaneous orders sell units that do not exist, so it **locks the product rows in PostgreSQL** before counting: of 20 orders placed at once for 5 units, exactly 5 are accepted.
- **Celery** makes the PDF invoices and expires unconfirmed holds; if Redis is down, the order still confirms and its invoice is queued later. **46 Django and 24 browser tests** run on every push, one with two browsers ordering the last units at once.

### Chrome Extensions (Solo): RIPHours & TabSaver

*JavaScript, Chrome APIs* | 2025 to 2026 | [RIPHours](https://chromewebstore.google.com/detail/riphours/iagjeekneaalapjnnofnifleaiondbbb) | [TabSaver](https://chromewebstore.google.com/detail/tabsaver/emjeegpjecaljggipjdaofmlkoolikdk)

- **RIPHours** (**500+ installs**): a browsing-time tracker that makes **zero network requests**, because most trackers send your whole history to a server. Tracked sites, limits and settings sync through Chrome's own storage instead of a backend, the clock pauses when you go idle, and site limits are a hard block.
- **TabSaver** (**700+ installs**): saves a working session as a snapshot that **keeps its tab groups**, which bookmarks flatten, and restores it in one click; sessions are named, searchable and exportable.

### Bloop: NASA Earth Imagery as Live Sound (Team)

*Next.js, TypeScript, Web Audio* | 2026 | [Live](https://bloop-ptsd.pages.dev/) | [GitHub](https://github.com/PratikDev/bloop)

- **First runner-up, NASA Space Apps Challenge 2026 (Chattogram).** Plays NASA's ocean temperature and rainfall imagery as live sound, so people who cannot see the maps can explore them by ear, by keyboard or in braille.
- Owned the **interface and accessibility** (most commits on the team): a keyboard-driven map that a screen reader announces once per move, captions and a Describe mode, low-vision themes, 320px phone layouts, and Bangla throughout.

### Kaker Theng: Handwriting to Font (Solo)

*Python, FastAPI, Next.js, OpenCV, HarfBuzz, fontTools* | 2026 | [Live](https://kaker-theng.web-applications.workers.dev/) | [GitHub](https://github.com/SamisDone/Kaker-Theng)

- Turns handwriting, drawn in the browser or a photographed template, into a **Bangla and English font**. Bangla is not written in the order it is typed (vowel signs move, conjuncts fuse letters), so mapping each key to one picture breaks.
- Kept **Noto Sans Bengali's shaping tables** and replaced only the outlines and widths, so every browser and word processor shapes the font correctly. Conjunct parts are cut from the user's own letters, checked against Noto's.
- A finished font renders **99.4% of consonant clusters** in 28M words of Bangla Wikipedia. Photos are straightened by their ArUco corners in OpenCV; no accounts, and drawings are deleted after an hour.

### Fileverge: Folder Comparison Desktop App (Solo)

*Rust, Tauri 2, React, SQLite* | 2026 | [Download](https://fileverge.pages.dev/) | [GitHub](https://github.com/SamisDone/Fileverge)

- Checks whether a copy, such as a backup, really matches its original. Names, sizes and dates can look right while the contents are wrong, so it reads both copies and calls a file identical only when their **SHA-256** hashes match.
- Every other file gets a status and a reason: different, missing, locked, permission denied, or changed while being read, caught by checking its size and timestamp before and after hashing. It never writes to either folder, and installs only **signed updates**, checked for only with permission.
- The engine is a **standalone Rust crate** and the interface only displays its results. It compared **100k files (5 GB) in 4.3s** on a warm cache, using 208 MB of memory; **99 Rust tests** run on Windows and Linux in CI.

### Parked: Desktop App for Resuming Work (Solo)

*Rust, Tauri 2, React, SQLite* | 2026 | [Download](https://parked2811.pages.dev/) | [GitHub](https://github.com/SamisDone/Parked)

- Saves where you stopped on a piece of work (a note, the next action, and the files and links you had open) so you can pick it up without rebuilding the context; a task manager asks for more structure than an interruption deserves.
- The React interface never touches the database: every read and write goes through a **typed Rust command** that validates it first. The SQLite schema is versioned, and an older Parked refuses to open a newer database.
- Released for Windows and Linux with a tray icon and a global shortcut; each release passes clippy and **94 Rust tests**.

### Sixpence: Personal Finance App (Solo)

*PHP 8, PostgreSQL, Docker, Chart.js* | 2026 | [Live](https://sixpence.web-applications.workers.dev/) | [GitHub](https://github.com/SamisDone/SixPence)

- Budgets and savings goals without a bank login. Budgets are **pace-aware**: they show what is left per day, and compare this month to the same day last month, not to last month's finished total, which always flatters.
- **No framework and no Composer packages**, so there is no back-end dependency to audit: prepared statements, CSRF tokens on every form, lockout after five failed sign-ins, and a PDF exporter and SMTP client written from scratch. **70 tests** run on PHP 8.1 to 8.4 on every push.

### Greenlight: Robot Arm Simulator (Lead Developer)

*Next.js, Three.js, Gemini API* | 2026 | [Live](https://greenlight-ptsd.vercel.app/) | [GitHub](https://github.com/SamisDone/GreenLight-IUT-Techathon-Hackathon)

- **IUT Techathon 2026 finalist.** Lets a robotics team test a motion change on a 3D arm in the browser first.
- Six inputs (joystick, keyboard, voice keywords, a **Gemini voice agent**, autonomous PIN entry, natural language) all become one command and run through one pipeline: an **inverse-kinematics planner**, a **safety gate**, then the executor, so no input can skip the gate. Wrote all of the software, 57 of 62 commits.

### DimSum: LLM-Assisted Energy Optimizer (Team of 4)

*Bun, TypeScript, Gemini API, Zod* | 2026 | [Live](https://dimsum.web-applications.workers.dev/) | [GitHub](https://github.com/SamisDone/DimSum-BUP-CSE-Fest-Preli-Team-PTSD)

- Turns a campus operator's plain-English notes into the cheapest 24-hour power plan that breaks no rules. An LLM's own plan can quietly break a constraint, so the model only reads the notes and a linear-program solver writes the plan.
- Built the **Gemini interpreter** and the **deterministic guardrail layer**: the model may only return flat fields, so malformed output cannot reach the solver, and the guardrails repair or discard each directive, with a regex fallback.
- Cut median model latency from **5.7s to 2.3s** without losing accuracy; 22 of 22 guardrail tests pass, and all ten published scenarios reproduce the reference cost exactly.

### RentEase: Property Management System (Team)

*React, TypeScript, Express, PostgreSQL* | 2026 | [GitHub](https://github.com/maha-shweta/Rent_Ease)

- Built the **landlord portal's front end**: dashboard, properties, tenants, leases, payments, utilities and analytics. Also fixed the tenant logout redirect and documented the codebase.

## Research & Publications

- **A Machine Learning and Explainable AI-Based Multiclass Police Fraud Prediction Scheme with SHAP Based Interpretability.** M. Chowdhury, J. Islam, Md. A. I. Semon, **S. Sarker**, M. M. Barua, A. Akter. *ICECTE 2026*, IEEE. [IEEE Xplore](https://ieeexplore.ieee.org/document/11429440)
- **7th place, DravidianLangTech @ ACL 2026 Shared Task (Telugu Prompt-Style Recovery).** First-author system paper on nine-way Telugu style classification with multilingual transformers. [Paper](https://aclanthology.org/2026.dravidianlangtech-1.58/) | [Code](https://github.com/priyontee-mojumder/Still-Loading-Prompt-Recovery-for-LLM-in-Telugu)
- **Undergraduate thesis (in progress): Grapheme-aware Bangla and English scene text recognition.** Reading text off photographs where Bangla and Latin script share a frame. Bangla graphemes are composed rather than laid out one character after the next, so a recogniser that treats a word as a flat sequence gives up the conjuncts.

## Leadership & Competitions

- **Leadership:** President, *CUET MUN Club* | Vice President (Organizing), *CUET Computer Club* | General Secretary, *IEEE CS CUET Development Wing* | Joint General Secretary, *CUET Debating Society*
- **Competitions:** First runner-up, NASA Space Apps Challenge 2026 (Chattogram). Finalist at IUT Techathon 2026, SciBlitz 2.0 AI Hackathon 2026, Infinity AI BuildFest 2026, PoliMemeDecode Datathon (CUET CSE Fest 2025), and MicroOps Hackathon 2025.
