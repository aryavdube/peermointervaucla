# Demo walkthrough

About ten minutes. Run `npm run reset` first so the dates and counts match, then `npm start`.

Open <http://localhost:3000/login>. Its four buttons sign in as a coach, an investigator, a content editor or the site administrator. Change role later from the account menu.

## 1. Project dashboard

**Jordan Lee, coach.** [/projects/mobile-monitoring](http://localhost:3000/projects/mobile-monitoring)

- "Continue coaching" shows the most useful next action: an open draft for MM-1042.
- Each row of marks is one participant's path through the 19 sessions. Tall marks are the reviews and the final plan.

## 2. Manual library

**Jordan Lee, coach.** [/manuals](http://localhost:3000/projects/mobile-monitoring/manuals)

- All 57 modules are on one page. Open [Sleep](http://localhost:3000/projects/mobile-monitoring/manuals/sleep) to see descriptions and review status.
- Press `/` and type "nap" to jump to a module from anywhere.

## 3. Module 4

**Jordan Lee, coach.** Go back to the dashboard and choose **Resume session**.

- The guide opens at step 2, where the draft was left. The chart is fictional and has a day with no data on purpose.
- Point out the layout. Serif text beside "Say" can be read aloud. "Coach only" is for staff.
- Go to step 3. Choose **Try it together** and tap the boxes as things are named. Show that breathing and skipping are equal choices.
- Choose **Handout PDF**. It opens in a small window that can be moved, zoomed, printed and downloaded. Move to step 4 with it open.
- Switch to **Handout** and back. The step and answers are still there.
- On step 5, type a next step, then choose **Save and exit** to show the warning. Stay on the page.

## 4. Session completion

**Jordan Lee, coach.** Go to step 6.

- The summary is for reading back to the Veteran. It is not saved.
- Choose **Complete session**. The log confirms it and highlights the row.

## 5. Investigator report

**Avery Patel, investigator.** [/reports](http://localhost:3000/projects/mobile-monitoring/reports)

- After a reset there are 32 sessions, 27 completed. Completing the draft makes it 28.
- Filter by coach or study ID. The figures, table and CSV change together.
- Choose **Details** on a row to see the record and that participant's other sessions.

## 6. Content editing

**Casey Brooks, content editor.** [Module 4 in the editor](http://localhost:3000/projects/mobile-monitoring/admin/modules/stress-management/04)

- Change the title and watch the preview, which uses the same components as the real page.
- Choose **Save draft**. Members still see the live version.
- Choose **Publish**. The dialog lists what changed.
- Open **Version history**, load version 1 and publish it to put the original back.

## If there is time

- **Taylor Chen, administrator.** [Members](http://localhost:3000/projects/mobile-monitoring/admin/members): change a role and confirm it.
- **Permissions.** As Jordan, open [the content table](http://localhost:3000/projects/mobile-monitoring/admin/modules) by its address. The server answers 403.
