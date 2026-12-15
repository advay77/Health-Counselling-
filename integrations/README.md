# Website enquiries in a Google Sheet

Each enquiry from the contact form is emailed to aatryeconsulting@gmail.com (Web3Forms) and is also added as a new row in a Google Sheet. The sheet can be downloaded as Excel at any time (File → Download → Microsoft Excel).

## One-time setup (about 5 minutes, signed in as aatryeconsulting@gmail.com)

1. Create a new Google Sheet, for example "Aatrye website leads".
2. Open **Extensions → Apps Script**.
3. Delete the sample code, paste in the whole of `google-sheets-leads.gs`, and save.
4. Click **Deploy → New deployment**. Set the type to **Web app**, then set:
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Click **Deploy** and allow access when Google asks. Google shows a warning because the script is new and unverified: choose **Advanced → Go to (project name)**.
6. Copy the **Web app URL**. It ends in `/exec`.
7. Put that URL in `SHEET_ENDPOINT` in `components/ContactPage.tsx`, then commit and deploy.

The first enquiry creates a **Leads** tab with the column headings. The **Status** column starts as "New", and **Status** and **Notes** are for the team to update by hand.

## Changing the script later

Edit it in Apps Script, then **Deploy → Manage deployments → Edit → Version: New version → Deploy**. The URL stays the same.
