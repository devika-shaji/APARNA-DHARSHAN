# RSVP setup (about 5 minutes)

1. Open your Google Sheet "Aparna & Dharshan | Wedding RSVP 2027" (it is already in your Google Drive and shared with the bride): https://docs.google.com/spreadsheets/d/1JHfNg57mZNMSHcWwZvOK4wuvNOmDZu0DkSxQYMQxcF0/edit
2. Click **Extensions > Apps Script**.
3. Delete everything in the editor and paste the full contents of `gas/Code.gs`. Click the save icon.
4. In the toolbar pick the function **setup** and click **Run**. Approve the permissions when Google asks.
5. Click **Deploy > New deployment**. Click the gear and choose **Web app**.
6. Set **Execute as: Me** and **Who has access: Anyone** (not "Anyone with Google account"). Click **Deploy**.
7. Copy the web app link ending in `/exec`. Open it in a browser: you should see `"ready":true`.
8. On Vercel: Project > Settings > Environment Variables. Add `VITE_RSVP_ENDPOINT` with that link, then redeploy.

## After you change Code.gs
Deploy > Manage deployments > pencil icon > Version: **New version** > Deploy. The /exec link stays the same.

## Note
The RSVP cannot be tested in Claude's private preview. Test it on the real website after deployment.

## Blessings
Guest wishes are saved on a second tab called "Blessings" in the same sheet. Run **setup** once (step 4) so the tab is created.
