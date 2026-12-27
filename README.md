# Peer Coaching Workspace

A Next.js demo of the Mobile Monitoring peer coaching platform. Coaches work through an interactive manual during a call and record the session. Editors publish the manuals, investigators review coaching activity and administrators manage projects.

**Everything in it is fictional.** There is no real authentication, institutional approval, participant data or wearable connection. Do not enter real participant information.

- [Demo walkthrough](docs/demo.md)
- [Deployment guide and questions for IT](docs/deployment.md)

## Open it online

<https://aryavdube.github.io/peermointervaucla/>

The online version has the same screens, rules and content, but no server. The database runs in the visitor's browser and changes stay on that device. Roles are therefore a demonstration there, not protection. To publish a new build, run `npm run build:pages` and push the `dist` folder to the `gh-pages` branch. The code that replaces the server is in `browser/`.

## Run it

You need Node.js 22.13 or later. Nothing else: no accounts, keys or external services.

```sh
git clone https://github.com/aryavdube/peermointervaucla.git
cd peermointervaucla
npm ci
cp .env.example .env.local
npm run dev
```

Open <http://localhost:3000>. The database is created and filled on the first request. Node prints a warning that SQLite is experimental, which is expected.

For a presentation, use the production build. It is faster.

```sh
npm run build
npm start
```

### Upgrading from version 1

The database layout changed. If you already have a `monitoring.sqlite` file, the app stops with a message until you run `npm run reset`. Resetting deletes changes made in the old demo.

### Reset the demo

```sh
npm run reset
```

This restores the original records, content and accounts, and signs everyone out. The server can keep running. Session dates are counted back from the day of the reset, so reset shortly before presenting.

### Checks

```sh
npm run lint
npm run typecheck
npm test
npm run build
```

## Demo accounts

Choose an account on the sign-in page. There are no passwords. To change role while presenting, open the account menu at the top right.

| Account      | Role in Mobile Monitoring | Notes                                |
| ------------ | ------------------------- | ------------------------------------ |
| Jordan Lee   | Coach                     | Has an open draft for MM-1042        |
| Morgan Ellis | Coach                     | Also a coach in Harbor Pilot         |
| Avery Patel  | Investigator              | Also an investigator in Harbor Pilot |
| Casey Brooks | Content editor            |                                      |
| Taylor Chen  | Site administrator        | Every project                        |

Harbor Pilot is a second, made-up project with one placeholder module. It exists to show that projects are separate.

## Direct links

Every link works on its own and after a refresh. A signed-out visitor signs in first and then returns to the same address. An account without permission gets a 403 page. The same list, with buttons that sign in as the right account, is at [/demo](http://localhost:3000/demo).

| Screen                   | Link                                                                                                                        | Who can open it               |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| Sign in                  | [/login](http://localhost:3000/login)                                                                                       | Everyone                      |
| Presentation links       | [/demo](http://localhost:3000/demo)                                                                                         | Everyone                      |
| Projects                 | [/projects](http://localhost:3000/projects)                                                                                 | Any account                   |
| Project home             | [/projects/mobile-monitoring](http://localhost:3000/projects/mobile-monitoring)                                             | Any member                    |
| Manual library           | […/manuals](http://localhost:3000/projects/mobile-monitoring/manuals)                                                       | Any member                    |
| Stress Management        | […/manuals/stress-management](http://localhost:3000/projects/mobile-monitoring/manuals/stress-management)                   | Any member                    |
| Sleep                    | […/manuals/sleep](http://localhost:3000/projects/mobile-monitoring/manuals/sleep)                                           | Any member                    |
| Physical Activity        | […/manuals/physical-activity](http://localhost:3000/projects/mobile-monitoring/manuals/physical-activity)                   | Any member                    |
| Module 4                 | […/manuals/stress-management/04](http://localhost:3000/projects/mobile-monitoring/manuals/stress-management/04)             | Any member                    |
| Module 4, 3-2-1 exercise | […/04?step=3](http://localhost:3000/projects/mobile-monitoring/manuals/stress-management/04?step=3)                         | Any member                    |
| Module 4, handout        | […/04?view=handout](http://localhost:3000/projects/mobile-monitoring/manuals/stress-management/04?view=handout)             | Any member                    |
| Module 4, handout PDF    | […/04/handout.pdf](http://localhost:3000/projects/mobile-monitoring/manuals/stress-management/04/handout.pdf)               | Any member                    |
| Session log              | […/sessions](http://localhost:3000/projects/mobile-monitoring/sessions)                                                     | Coach                         |
| Log a past session       | […/sessions/new](http://localhost:3000/projects/mobile-monitoring/sessions/new)                                             | Coach                         |
| Session report           | […/reports](http://localhost:3000/projects/mobile-monitoring/reports)                                                       | Investigator, administrator   |
| Content table            | […/admin/modules](http://localhost:3000/projects/mobile-monitoring/admin/modules)                                           | Content editor, administrator |
| Module 4 in the editor   | […/admin/modules/stress-management/04](http://localhost:3000/projects/mobile-monitoring/admin/modules/stress-management/04) | Content editor, administrator |
| Media                    | […/admin/media](http://localhost:3000/projects/mobile-monitoring/admin/media)                                               | Content editor, administrator |
| Members and study IDs    | […/admin/members](http://localhost:3000/projects/mobile-monitoring/admin/members)                                           | Site administrator            |

Modules use two digits, 01 to 19. Add `?step=1` to `?step=6` to open a step. Report filters are part of the address, so a filtered report can be linked too.

## Where the content comes from

- **Module 4, Breathing & Grounding,** follows the supplied coach guide, Veteran handout and website example. It starts as published.
- **The other 56 modules** use the titles and descriptions from the supplied curriculum outline. The session text and handouts were drafted for this demo and are labeled as drafts for stakeholder review. They have not been reviewed by a clinician, a peer specialist or a Veteran.
- "Published" means visible in this demo. It is not study or IRB approval.

The source documents are not in this repository.

## What is stored

A session record holds the study ID, module, date, status and coach, plus its project. While a draft is open, the step to return to is kept in a separate table and deleted when the session closes. Practice answers, goals, confidence ratings and handout answers are never sent to the server.

## How the code is organized

```text
app/            Routes. Pages check access, load data and hand it to features.
features/       Screens by task: guide, handout, sessions, reports, editor, shell.
components/     Small shared pieces: dialogs, menu, status marks, session line.
lib/            Rules and data access with no React. This is what the tests cover.
data/           Fictional accounts and records, and the curriculum text.
assets/fonts/   Font files used to draw the handout PDFs.
public/demo/    One silent sample training clip.
scripts/        The reset command.
tests/          Functional tests that run on a temporary database.
```

Some places to start:

- `lib/access.ts` has the roles, what each may do and the demo sign-in. Every data function takes a `ProjectAccess`, so a query cannot be written without a project and a role.
- `lib/request.ts` connects those rules to Next.js. Pages call `requireAccess()`, which redirects or returns a 403.
- `lib/db.ts` is the only file that opens SQLite. It also holds the schema.
- `lib/content.ts` checks module text and lists what is missing before publishing.
- `lib/handout-pdf.ts` draws the two-page handout. It receives handout text only.
- `features/guide/SessionWorkspace.tsx` is the page a coach uses during a call.

Fonts are bundled, so the app makes no outside requests. The serif appears only on words a coach can say aloud.

## Known limits

- Sign-in is a role picker for demos. It proves nothing about who someone is.
- SQLite needs one server with a disk that keeps files. See the [deployment guide](docs/deployment.md).
- Uploads are checked for type, size, page count and active content, but not for viruses.
- Generated PDFs cover Latin text. Other characters print as "?". Upload a PDF for other languages.
- Generated PDFs are not tagged for screen readers. The web handout has the same text and is the accessible version.
- Monitoring charts are drawn from a formula. No device is connected.
- There is no audit trail beyond module version history.
- Two people cannot edit the same module at once. The second person to save is told to reload.
