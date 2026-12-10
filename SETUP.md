# Twelve Minute Reasoning Test: setup

About 10 minutes on a computer. The GitHub side is already set up; you only need to create the Google Sheet and paste its address into `config.js`.

## What's in the folder

| File | Goes where | What it does |
|---|---|---|
| index.html | GitHub (already uploaded) | The test page you send to people. It never shows anything about IQ. |
| admin.html | GitHub (already uploaded) | Your results page, locked by a passcode. IQ estimates appear only here. |
| bank.js | GitHub (already uploaded) | The 200 questions: 50 slots with 4 versions each. Each test draws one version per slot. |
| config.js | GitHub (already uploaded) | One line you edit: the address results are sent to. |
| apps-script/Code.gs | Google Sheet | Receives results and writes them to the sheet. |

## 1. Create the results sheet (Google)

1. Create a new Google Sheet. Name it something like "Reasoning test results".
2. Open **Extensions > Apps Script**. Delete the starter code, paste in all of `Code.gs`, and save.
3. Click the gear icon (**Project Settings**). Under **Script Properties**, add:
   - Property: `ADMIN_KEY`
   - Value: a passcode of your choice. You'll type it on the admin page.
4. Click **Deploy > New deployment**. Choose the type **Web app** and set:
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Click **Deploy** and approve the permissions. Google warns that the app is unverified; choose **Advanced**, then **Go to (project name)**.
6. Copy the **Web app URL**. It ends in `/exec`.

## 2. Connect the site

Open `config.js` in this repository (pencil icon to edit on GitHub) and paste that URL between the quotes after `endpoint:`.

To show takers their raw score out of 50 when they finish, change `showScore` to `true`. They never see IQ figures either way.

## 3. GitHub Pages

Already done. The site is published from the `main` branch of this repository at
`https://kpeterek.github.io/career_aptitude/`.

After you edit `config.js` on GitHub and commit, the site updates within a minute or two.

## 4. Test it yourself

1. Open the test link, enter your name, answer a few questions, and press **Finish**. The page should say "Submitted."
2. Check that a row appeared in the **Results** tab of your Google Sheet.
3. Open `https://kpeterek.github.io/career_aptitude/admin.html`, enter your passcode, and confirm you can see the row.
4. Delete your test row from the sheet if you don't want it counted.

## 5. Share it

Send colleagues the main link only: `https://kpeterek.github.io/career_aptitude/`.

## Notes

- **The admin page can be found by name.** Anyone who guesses `admin.html` sees only a passcode box, because the data needs your passcode.
- **The questions are public.** A public repository exposes `bank.js`, answers included. That's fine for a handful of colleagues; just don't send the repository link around.
- **Retakes:** each device avoids the question versions it has already seen, until it runs out.
- **Changing Code.gs later:** edits only take effect after **Deploy > Manage deployments > Edit > Version: New version > Deploy**. The URL stays the same.
- **Changing the passcode:** edit `ADMIN_KEY` in Script Properties. No redeploy is needed.
- **Raw data:** everything is also in your Google Sheet. The "Form", "Marks" and "Answers" columns list the questions each person got, whether each was right (1), wrong (0) or skipped (-), and what they answered.
