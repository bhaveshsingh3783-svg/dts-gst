# IndieOS GST Invoice Engine - Carrd Landing Page Copy

## Section 1: Hero

**Headline:** GST invoicing, organized in Google Sheets.

**Subheadline:** Create numbered invoices, calculate a same-state or inter-state tax split from your configured state codes, generate a PDF in Drive, email it to your client, and prepare a GSTR-1 JSON draft for review.

**CTA button:** Get the setup details — ₹1,499
**CTA destination:** https://rzp.io/rzp/Yp4xeHC

## Section 2: The workflow

Invoices often mean repeating the same client details, tax calculations, file exports, and follow-up steps. IndieOS brings those steps into a Google Sheet you can review and control.

## Section 3: What the current engine does

- Creates an invoice log entry from client, description, HSN/SAC, quantity, rate, GST rate, and configured state codes.
- Calculates CGST and SGST when the supplier and client state codes match, or IGST when they differ.
- Generates a PDF using the invoice template and saves it to a Drive folder.
- Emails a generated PDF to the client address in the CLIENTS tab.
- Prepares a GSTR-1 JSON draft from unreported invoices for the selected month.
- Includes setup validation and utility functions for GSTIN format/checksum and amount-in-words conversion.

The engine is an aid for organizing invoice data. Review invoice fields and every export against current GST requirements before using them for filing. JSON output has not been represented here as officially validated.

## Section 4: How it works

1. Make a private copy of the provided Google Sheet and confirm its required tabs are present.
2. Enter your business settings and add client records, including state codes and email addresses as needed.
3. Create test invoices, inspect the tax split and PDF, then review a sample export in the GST Offline Tool before relying on the workflow.

## Section 5: Product demo

Show the invoice input, same-state and inter-state examples, generated PDF, email flow, and JSON draft. Use test data only. Do not show private client records or imply filing has been tested unless it has.

**Demo video:** https://veyo.shop/#demo

## Section 6: Price and access

**Price:** ₹1,499 (Launch special, regular ₹2,499)

State exactly what the current purchase includes, the license duration, update/support terms, and refund terms. Includes 1-year license validity, Google Sheets engine + templates, email support, and free updates during the license period.

**Checkout URL:** https://rzp.io/rzp/Yp4xeHC

## Section 7: FAQ

**Does this file returns for me?** No. It prepares invoice records and a JSON draft; you remain responsible for review and filing through the applicable GST process.

**Is the JSON guaranteed to pass validation?** No such guarantee is made. Test a representative export in the current GST Offline Tool and verify it before using it.

**Does it replace a CA?** No. It is a spreadsheet workflow, not tax or accounting advice. Consult a qualified professional for your circumstances.

**Where does it run?** In Google Sheets and Apps Script, using Google services for Drive, email, and spreadsheet operations. Google authorization and account settings apply.

**Does it include a Notion workspace?** No Notion workspace is part of the current project deliverables.

## Section 8: Footer

IndieOS GST Invoice Engine

Support: bhaveshsingh3783@gmail.com
Policies: https://veyo.shop/legal.html
FAQ: https://veyo.shop/faq.html