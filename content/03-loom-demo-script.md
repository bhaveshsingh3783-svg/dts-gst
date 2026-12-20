# Loom Demo Script (3-4 Minutes)

Record with a test Google account and fictional client data. Narrate what each step does and distinguish a prepared export from a filed or officially validated return. Do not show real GSTINs, client data, email addresses, or license records.

## Scene 1: What the tool is (0:00-0:20)

**Screen:** Google Sheet with the Invoice Engine menu.
**Narration:** "IndieOS is a Google Sheets and Apps Script workflow for creating invoice records, generating PDFs, sending those PDFs, and preparing a monthly GSTR-1 JSON draft. It does not file returns for you."

## Scene 2: Settings and client records (0:20-0:50)

Show the required tabs and sample-only settings. Point out the supplier state code, invoice prefix, next number, client state code, GSTIN, and email. Avoid opening Apps Script unless you are ready to explain the permissions and code accurately.

## Scene 3: Create a test invoice (0:50-1:35)

Enter a fictional client, description, HSN/SAC, quantity, rate, and GST rate in INVOICE_GEN. Create one same-state test and show the calculated CGST/SGST values in INVOICE_LOG. Use figures that you independently checked; label them as an example, not a tax determination.

## Scene 4: Inter-state example (1:35-2:00)

Use a second fictional client with a different state code. Show the IGST calculation and point out that the current code chooses the split by comparing the configured state codes. Explain that users must confirm the applicable place-of-supply treatment for their transaction.

## Scene 5: PDF and email (2:00-2:45)

Generate a PDF from the sample invoice and show it in the Drive folder. Check the business/client details, totals, and bank fields. Then email it to a controlled test inbox and show the attachment. Do not suggest the email sends without user authorization.

## Scene 6: Prepare an export draft (2:45-3:30)

Choose a test month, prepare the GSTR-1 JSON draft, and show the output tab. State: "This is a draft output. We have not represented it as filing-ready or officially validated. Review the data and test it in the current GST Offline Tool before any use."

## Scene 7: Close (3:30-3:45)

**Screen:** Product page or support contact.
**Narration:** "Check the setup requirements, current feature list, license terms, and refund policy before purchasing."

**Published demo URL:** https://veyo.shop/#demo

## Recording checklist

- Use a separate test sheet and controlled test email.
- Hide account identifiers, browser bookmarks, personal files, and notifications.
- Confirm example values and labels before recording.
- Do not show an official validation result unless you actually ran the current tool on the exact output and can reproduce it.
- Re-record if the product behavior or interface changes.
