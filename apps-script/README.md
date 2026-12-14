# Connect RSVP emails

The wedding page submits RSVP names and attendance choices to the Google Apps Script in `Code.gs`. That script sends the details to `ravindu.dilshan1013@gmail.com`.

## Deploy it from your Google account

1. Open [script.google.com](https://script.google.com) while signed in to the Google account you want to send the RSVP emails from.
2. Create a new project. Replace the starter code with the contents of `Code.gs`, then save.
3. Choose **Deploy** → **New deployment**. Select **Web app**.
4. Set **Execute as** to **Me** and **Who has access** to **Anyone**, then deploy and approve the requested mail permission.
5. Copy the deployed web app URL. It should start with `https://script.google.com/macros/s/`.
6. In `index.html`, replace `PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE` in `C.rsvpEndpoint` with that URL, then upload the updated site.

The endpoint uses the deploying Google account's email quota. Google's current Apps Script quota for consumer accounts is 100 email recipients per day and may change: https://developers.google.com/apps-script/guides/services/quotas
