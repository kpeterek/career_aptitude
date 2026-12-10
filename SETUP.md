# Twelve Minute Reasoning Test: setup

Takers see only the test and a thank-you message. Each result is emailed to you with the person's score, an IQ estimate, and every question they missed.

## Files

| File | What it does |
|---|---|
| index.html | The test page you send to people. It never shows anything about IQ. |
| bank.js | 782 questions, each rated from level 1 (easiest) to 5 (hardest): the 500-question bank, the original 200, and 82 hard items added for the top levels. |
| config.js | Where results go. You paste one key here. |
| admin.html | Optional results dashboard. It works only with the Google Sheet option below. |
| apps-script/Code.gs | Optional Google Sheet backend for admin.html. |

## 1. Turn on GitHub Pages

1. Go to https://github.com/kpeterek/career_aptitude/settings/pages
2. Under **Build and deployment**, set Source to **Deploy from a branch**.
3. Set Branch to **main** and the folder to **/ (root)**, then click **Save**.
4. After a minute or two, the test is live at https://kpeterek.github.io/career_aptitude/

## 2. Get results by email (done: the key is in config.js)

1. Go to https://web3forms.com, enter the email address where you want results, and request an access key. No account or card is needed. The free plan allows 250 submissions a month.
2. The key arrives by email. It looks like `a1b2c3d4-e5f6-7890-abcd-ef1234567890`.
3. Open `config.js` in this repository on GitHub, click the pencil icon, paste the key between the quotes after `web3formsKey:`, and click **Commit changes**.

The key only lets a page send email to your address, so it is safe to keep in public code.

## 3. Test it yourself

1. Open https://kpeterek.github.io/career_aptitude/, enter your name, answer a few questions, and press **Finish**. The page should say "Submitted."
2. Check your inbox for "Reasoning test: (name), (score)/50". Check spam the first time; Web3Forms sends from a shared address.

## 4. Share it

Send colleagues https://kpeterek.github.io/career_aptitude/ only.

## Notes

- **What takers see:** the test, then a reasoning profile: a spider chart of six skills (Verbal, Numbers, Patterns, Logic, Detail, Spatial) scaled to their own strongest area, their two strongest areas, and one area to grow, with buttons to email or copy it to themselves. No score, ranking, careers or IQ appear. Turn on the raw score with `showScore`, or turn off the profile with `showProfile`, in config.js. Your email notes exactly what each person was shown and adds a right-of-attempted count for each skill.
- **The code is public.** A public repository exposes `bank.js` (answers included) and the score conversion in the page code. That's fine for a handful of colleagues; just don't send the repository link around.
- **Cheating checks:** each email has an "Integrity checks" section, and the subject starts with [CHECK] when anything looks off. It records every time the person left the test page (tab or app switch, browser sidebar) with the question and how long they were away, blocked copy and right-click attempts, seconds spent on each question, and accuracy on the 10 hardest questions. Flags fire on any time away from the page, any copy attempt, a score of 45 or more, 8 of 10 or better on the hardest questions, an unusually steady pace, or no slowdown on hard questions combined with high accuracy. Takers are told on the start screen that switching tabs or apps is recorded. A phone used as a second device leaves no trace, so proctor in person if it matters.
- **Guessing:** answer options are shuffled on every test, so no letter is more likely to be right. Each email also shows a guessing-adjusted score, which subtracts the points expected from lucky guesses, and flags anyone who answers faster than they could read (median under 4 seconds), picks the same answer position on 60% or more of questions, or whose score halves after the guessing adjustment.
- **Shared form for a group:** add `?form=` and any code to the link, for example `https://kpeterek.github.io/career_aptitude/?form=team1`. Everyone using that exact link gets the same 50 questions in the same order with the same answer order, so scores compare directly. Without a code, each test is a fresh random draw. Your email notes which form was used.
- **Form equivalence:** tools/simulate2.py stress-tests random forms. Assuming the difficulty ratings are off by a fair amount, an average person's expected score varies by about 0.9 points between random forms (99% within about plus or minus 2.3 points), against about 1.9 points of answer-by-answer luck on any single sitting. Each form also avoids repeating the same question template where the bank allows.
- **Randomizing:** every test has five blocks of 10 questions at levels 1 to 5, so difficulty rises the way the Wonderlic does. Each block has a fixed subject mix (verbal, arithmetic, patterns, logic, clerical, spatial), totaling 10, 12, 8, 10, 5 and 5, shuffled within the block. Each device avoids questions it has already seen. Item W01-10 was edited (circle replaced with pentagon) because circle was also a defensible answer.
- **If a send fails,** the page keeps the result and retries when the person presses "Try sending again" or reopens the page on the same device.

## Google Sheet backup and admin dashboard (connected)

Use this only if you want a results table at `/admin.html` in addition to the emails.

1. Create a Google Sheet. Open **Extensions > Apps Script**, replace the starter code with all of `apps-script/Code.gs`, and save.
2. Click the gear icon (**Project Settings**). Under **Script Properties**, add `ADMIN_KEY` with a passcode of your choice.
3. Click **Deploy > New deployment**, choose the type **Web app**, set Execute as **Me** and Who has access **Anyone**, then click **Deploy** and approve the permissions. When Google warns that the app is unverified, choose **Advanced**, then **Go to (project name)**.
4. Copy the Web app URL (it ends in `/exec`) and paste it after `endpoint:` in config.js.
5. Open https://kpeterek.github.io/career_aptitude/admin.html and enter your passcode.

Edits to Code.gs take effect only after **Deploy > Manage deployments > Edit > Version: New version > Deploy**.
