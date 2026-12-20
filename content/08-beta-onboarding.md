# Beta Tester Onboarding Guide

Thanks for testing IndieOS GST Invoice Engine. Use test data and a separate Google account/sheet where possible. This is a beta workflow: do not use generated records or exports for filing until you have reviewed and independently verified them.

## Before you start

You need a Google account, access to the seller-provided Google Sheet/template, and permission to authorize its Apps Script. Confirm with the maintainer that the sheet is configured with these tabs: SETTINGS, CLIENTS, INVOICE_GEN, INVOICE_LOG, GSTR1_EXPORT, and TEMPLATE_INVOICE. The source project does not automatically create the full workbook structure.

Product copy link: https://docs.google.com/spreadsheets/d/1k5xzl4of1rFWsJ7WXG5U7xhCEsWKwqSGI6o-vVwD33U/copy
Demo link: https://veyo.shop/#demo

## 1. Confirm access and license

Reload the sheet and check for the **Invoice Engine** menu. The script checks the active Google account against an active record in a LICENSES tab with a future valid-until date. Ask the maintainer to provision your test access; do not send your password or share a real client sheet. The project code does not expose a self-service activation screen.

## 2. Configure test settings

In SETTINGS, confirm the key/value rows used by the script:

| Setting key | Test value |
|---|---|
| My_Name | Fictional test supplier |
| My_GSTIN | Use a test value provided by the maintainer |
| My_State_Code | A valid two-digit state code for the test |
| Invoice_Prefix | TEST |
| Next_Invoice_Num | 1 |
| My_Address | Fictional address only |
| Bank_Name, Bank_Account, Bank_IFSC, UPI_ID | Leave blank or use controlled test values |

Do not put live banking information in a test workspace.

## 3. Add fictional client data

Add a row to CLIENTS with a test Client_ID, fictional name, state code, GSTIN if needed for export testing, and a controlled email address if testing email. The script reads the CLIENTS headers to find fields including Name, State_Code, GSTIN, and Email.

## 4. Create a test invoice

In INVOICE_GEN, enter:

| Cell | Field |
|---|---|
| B2 | Client ID |
| B3 | Description |
| B4 | HSN/SAC |
| B5 | Quantity |
| B6 | Rate |
| B7 | GST rate |

Choose **Invoice Engine > Create Invoice**. Inspect the new INVOICE_LOG row and independently check the invoice number, taxable value, state-based split, and total. The script uses state-code equality/difference for the split; it is not a complete place-of-supply rules engine.

## 5. Test PDF and email

Choose **Setup Invoice Template** if TEMPLATE_INVOICE does not exist, then create a test PDF from a logged invoice. Check every detail and total. To test email, use a controlled inbox listed on the test client and confirm authorization prompts. Never email a real invoice during beta testing.

## 6. Review an export draft

Use a test period in YYYY-MM format and choose **Prepare GSTR-1**. The current exporter builds a B2B-style JSON draft and expects client GSTINs. Review the output and the script's status changes. Before any production use, validate the exact JSON with the current GST Offline Tool and get appropriate professional review. Preparation is not filing.

## 7. Send feedback

Feedback: reply to bhaveshsingh3783@gmail.com with your testing notes or issue details.

Please report the steps taken, expected behavior, actual behavior, and a redacted screenshot or error message. Do not include passwords, license keys, real GSTINs, client information, or financial documents. Testimonial permission must be separately requested and is optional.

## Troubleshooting

| Issue | Check |
|---|---|
| Menu missing | Reload the sheet and confirm the Apps Script is attached. |
| License alert | Confirm you are signed into the test account and ask the maintainer to provision a valid test record. |
| Missing tab error | The workbook structure must be configured; the source code does not create every required tab. |
| PDF error | Check TEMPLATE_INVOICE exists and Google Drive authorization was granted. |
| No invoices found | Check invoice dates, selected YYYY-MM period, status, and reported flag. |
| Export issue | Redact the data and send the exact error text to the maintainer; do not treat the JSON as validated. |

Support email: bhaveshsingh3783@gmail.com. We reply within 24 hours.
