# Customer Email Sequence (4 Emails)

Configure sender identity, access links, email consent, and support coverage before enabling automation. Send promotional follow-ups only where the recipient has the required consent and provide the email platform's unsubscribe mechanism.

## Email 1: Immediately after purchase

**Subject:** Your IndieOS GST Invoice Engine access

Hi {{ first_name | default: 'there' }},

Thanks for your purchase! Your product materials and access links are ready:

- Google Sheet engine template: https://docs.google.com/spreadsheets/d/1k5xzl4of1rFWsJ7WXG5U7xhCEsWKwqSGI6o-vVwD33U/copy
- Setup & onboarding guide: https://veyo.shop/faq.html
- Walkthrough demo: https://veyo.shop/#demo
- FY 2025-26 Tax Survival Checklist (Google Doc): https://docs.google.com/document/d/1_6-675S8y9u3dgsspd7ZegOtYUTuNIQRqpeb9METPtk/edit?usp=sharing
- Tax Checklist (Direct PDF): https://docs.google.com/document/d/1_6-675S8y9u3dgsspd7ZegOtYUTuNIQRqpeb9METPtk/export?format=pdf
- Help Center & FAQ: https://veyo.shop/faq.html

Start with fictional data to test your workflow. Confirm the required tabs are present and the "Invoice Engine" menu appears in the menu bar. The Apps Script requires standard Google authorization to create PDFs in Drive and send client emails.

This tool organizes invoice records and prepares a GSTR-1 JSON draft; it does not automatically file returns or replace qualified tax review. Reply directly to this email if you have any questions or need your Google account provisioned.

Regards,  
Bhavesh Singh  
IndieOS (veyo.shop)

---

## Email 2: Day 1 - Setup check

**Subject:** Start with a test invoice

Hi {{ first_name | default: 'there' }},

Before entering live business records, make a test copy and use fictional supplier and client details. Confirm the SETTINGS and CLIENTS tab values, then create a sample invoice from INVOICE_GEN.

Check the INVOICE_LOG entry carefully: invoice number, quantity, rate, taxable value, state codes, tax split (CGST/SGST vs IGST), and total. The split logic compares the configured supplier and client state codes.

- Setup guide: https://veyo.shop/faq.html
- Support email: bhaveshsingh3783@gmail.com

Regards,  
Bhavesh Singh  
IndieOS (veyo.shop)

---

## Email 3: Day 3 - Review the JSON draft

**Subject:** How to inspect a GSTR-1 JSON draft

Hi {{ first_name | default: 'there' }},

The **Prepare GSTR-1** menu option creates a JSON draft for a selected YYYY-MM period from unreported invoice rows in your sheet.

Treat the output as a draft until you have verified its data and tested the exact JSON in the official GST Offline Tool. Preparing or exporting data does not submit a return to the GST portal. Always keep a backup before marking rows as reported.

- Official GST Portal: https://www.gst.gov.in/
- Help Center & Docs: https://veyo.shop/faq.html

For specific tax treatment or filing queries, consult a qualified Chartered Accountant.

Regards,  
Bhavesh Singh  
IndieOS (veyo.shop)

---

## Email 4: Day 7 - Feedback and support

**Subject:** How did setup go?

Hi {{ first_name | default: 'there' }},

Did the test workflow behave smoothly for you? 

We'd love to hear your feedback! Reply directly to this email with:
1. What step did you test?
2. What did you expect vs what actually happened?
3. How would you rate the experience (1-10)?
4. Any suggestions for improvement?

Please do not email passwords, license details, real GSTINs, client records, or private financial documents. Sharing a testimonial is completely optional and requires your explicit permission.

Thank you for choosing IndieOS!

Regards,  
Bhavesh Singh  
IndieOS (veyo.shop)
