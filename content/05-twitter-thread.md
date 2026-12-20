# X Thread (5 Posts)

## Post 1

I built a Google Sheets + Apps Script workflow for GST invoice records.

Create an invoice, generate a PDF in Drive, email it, and prepare a monthly GSTR-1 JSON draft.

It does not file returns for you. A quick look at the workflow:

## Post 2

Enter client and line-item details once. The sheet logs an invoice number and calculates CGST/SGST or IGST from the supplier and client state codes you configured.

Always review place of supply and tax treatment for your transaction; a state-code comparison is not a substitute for tax advice.

## Post 3

From the invoice log, the script can generate a PDF in Google Drive and send it to the client email saved in the CLIENTS tab.

Google account permissions are required for Sheets, Drive, and email operations.

## Post 4

The GSTR-1 function prepares a JSON draft from unreported invoice rows for a selected month.

Treat it as a starting point: review the data and test the exact output in the current GST Offline Tool. No official validation or successful filing claim is being made here.

## Post 5

IndieOS GST Invoice Engine is being prepared for release. Check the actual feature list, setup requirements, license, price, and policies before you buy.

Product page: https://veyo.shop

Questions/feedback: bhaveshsingh3783@gmail.com
