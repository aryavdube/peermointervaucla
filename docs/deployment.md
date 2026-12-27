# Deployment guide

No hosting has been set up and no cloud resources were created. Pantheon and AWS are both still open. This page covers a private demo server, then what has to be settled before anything beyond a demo.

## Private demo server

The app is one Node.js process and one database file.

1. Use Node.js 22.13 or later on a server that only invited people can reach, behind HTTPS and an access check such as a VPN or a proxy login.
2. Copy the code, then run `npm ci` and `npm run build`.
3. Set `DEMO_ENABLED=1`. Set `DEMO_DB` to a path on a disk that survives restarts, outside `public/`.
4. Run `npm start`. Use one process only. Two processes on different disks would each have their own data.
5. To reset, run `npm run reset` with the same settings.

Anyone who can reach the demo can choose the administrator account. Do not put it on the open internet.

If `DEMO_ENABLED` is not `1`, nobody can sign in and existing sign-ins stop working.

### Vercel

Serverless hosts do not keep files, so the demo can keep its SQLite file in a private Vercel Blob store.

1. Create a project from this repository and connect a **private** Blob store to it.
2. Set `DEMO_ENABLED=1`, `DEMO_SHARED_COPY=1` and `DEMO_DB=/tmp/demo.sqlite` for production.
3. Deploy. The first change creates `demo/monitoring.sqlite.gz` in the store.
4. To reset, delete that file and redeploy. `npm run reset` only affects a local file.

Every change uploads the whole file, which suits a demo with a few people at a time and not a study. The free plan limits Blob operations each month. Anyone with the address can choose any demo account, including the administrator, so share it with care and keep it fictional.

## Before any real use

### Questions for IT

| Topic      | Pantheon                                                                                             | AWS                                                                                              |
| ---------- | ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Runtime    | Is Next.js 16 on Node.js 22 supported with server rendering, form posts and file uploads up to 4 MB? | Which service is approved to run a Node.js container or server?                                  |
| Storage    | Is there an approved relational database and private file storage? Local disk may not persist.       | Which managed PostgreSQL and private file storage are approved, and in which account and region? |
| Identity   | Can the approved identity provider be used, including for staff outside the UCLA network?            | The same question. Who creates and removes accounts?                                             |
| Operations | Who applies updates, reads logs and restores backups?                                                | The same question, plus network and encryption settings.                                         |

Also confirm, whichever host is chosen:

- whether coded study IDs may be stored there, and for how long
- who may export the activity log
- what has to be logged for audit
- which video host is approved
- the process for security and accessibility review

### What to replace in the code

| Part          | Now                                        | Where                                                                              | Change                                                                                                                              |
| ------------- | ------------------------------------------ | ---------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Sign-in       | Demo account picker                        | `signIn()` and `findUser()` in `lib/access.ts`, `startLogin()` in `lib/request.ts` | Use the approved identity provider and map each person to a row in `users`. Roles and project checks stay as they are.              |
| Database      | SQLite                                     | `lib/db.ts` and the queries in `lib/`                                              | Use a managed database with migrations. Queries are plain SQL. They are synchronous today and need `await` with a network database. |
| Files         | Stored in the database                     | `readMedia()` and `addMedia()` in `lib/media.ts`                                   | Use approved private storage and add virus scanning.                                                                                |
| Demo accounts | The four role buttons and the account menu | `features/account/RoleButtons.tsx`, `features/shell/AccountMenu.tsx`, `app/demo`   | Remove.                                                                                                                             |

The intake proposes Supabase and Vercel. The code depends on neither, so an approved service can take their place.

### Content

All curriculum text needs stakeholder review before use with a Veteran. The safety text refers to the study-approved escalation procedure and does not contain one.
