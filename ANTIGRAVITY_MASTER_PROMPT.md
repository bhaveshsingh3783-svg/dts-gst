# MASTER PROMPT FOR ANTIGRAVITY AGENT — IndieOS Compliance OS (veyo.shop)

You are executing the complete launch workflow for a product called "IndieOS Compliance OS" by Bhavesh Singh. You have full browser automation access. Follow every step exactly. Do not skip, reorder, or improvise. Ask me before any irreversible action (publishing posts, sending payments, mass DMs).

---

## PROJECT CONTEXT

**Product:** IndieOS Compliance OS — a Google Sheets + Apps Script GST invoice engine with Notion workspace for Indian freelancers.
**Owner:** Bhavesh Singh | bhaveshsingh3783@gmail.com
**Domain:** veyo.shop
**Price:** ₹1,499 (launch), ₹2,499 (regular)
**Payment Processor:** Razorpay (logged in, account active)
**Sheet Link:** https://docs.google.com/spreadsheets/d/1k5xzl4of1rFWsJ7WXG5U7xhCEsWKwqSGI6o-vVwD33U/copy
**Apps Script Code:** C:\Users\bhave\OneDrive\Desktop\app\indieos-gst-engine\src\main.ts (already compiled and pushed to Sheet via clasp)
**Content Files:** C:\Users\bhave\OneDrive\Desktop\app\indieos-gst-engine\content\ (12 files: 01 through 12)
**Deploy Copy:** C:\Users\bhave\OneDrive\Desktop\veyo\ (full project copy for domain upload)

The Apps Script engine is fully built. It has: createInvoice, generatePDF, sendEmail, prepareGSTR1, exportGSTR1CSV, issueAndLog (one-click flow), setupDataValidation (dropdowns), createDashboard, validateSetup, license gating, telemetry, help menu. All code is pushed and working. Your job is the LAUNCH — everything outside the code.

---

## FILE LOCATIONS REFERENCE

Read these files before starting each task. They contain the exact copy to use:

| File | Path | Purpose |
|------|------|---------|
| 01 | C:\Users\bhave\OneDrive\Desktop\app\indieos-gst-engine\content\01-carrd-landing-page.md | Landing page copy |
| 02 | C:\Users\bhave\OneDrive\Desktop\app\indieos-gst-engine\content\02-lead-magnet-tax-checklist.md | PDF lead magnet |
| 03 | C:\Users\bhave\OneDrive\Desktop\app\indieos-gst-engine\content\03-loom-demo-script.md | Demo recording script |
| 04 | C:\Users\bhave\OneDrive\Desktop\app\indieos-gst-engine\content\04-linkedin-launch-post.md | LinkedIn post |
| 05 | C:\Users\bhave\OneDrive\Desktop\app\indieos-gst-engine\content\05-twitter-thread.md | X/Twitter thread |
| 06 | C:\Users\bhave\OneDrive\Desktop\app\indieos-gst-engine\content\06-reddit-draft.md | Reddit post |
| 07 | C:\Users\bhave\OneDrive\Desktop\app\indieos-gst-engine\content\07-dm-templates.md | DM outreach templates |
| 08 | C:\Users\bhave\OneDrive\Desktop\app\indieos-gst-engine\content\08-beta-onboarding.md | Beta tester guide |
| 09 | C:\Users\bhave\OneDrive\Desktop\app\indieos-gst-engine\content\09-access-delivery-file.txt | Post-purchase delivery file |
| 10 | C:\Users\bhave\OneDrive\Desktop\app\indieos-gst-engine\content\10-email-sequence.md | 4-email customer sequence |
| 11 | C:\Users\bhave\OneDrive\Desktop\app\indieos-gst-engine\content\11-help-center-faq.md | FAQ/Help page |
| 12 | C:\Users\bhave\OneDrive\Desktop\app\indieos-gst-engine\content\12-legal-policies.md | ToS, Privacy, Refund Policy |

Replace all placeholder text like [PASTE URL], [ADD LINK], ADD SENDER NAME etc. with actual values as you complete each step.

---

## EXECUTION ORDER (FOLLOW EXACTLY)

### STEP 1: RAZORPAY PAYMENT LINK

Bhavesh is logged into Razorpay on veyo.shop domain.

1. Navigate to Razorpay Dashboard → Payment Links → Create Payment Link
2. Fill: Purpose = "IndieOS Compliance OS", Amount = 1499 INR, Currency = INR
3. Description: "Complete GST invoicing system for Indian freelancers. Includes Google Sheet engine + Notion workspace."
4. Enable UPI, Cards, Net Banking as payment methods
5. Set redirect URL to veyo.shop/thank-you (create this page later if needed)
6. Generate the link
7. Copy the payment link URL
8. Report the URL back to me immediately — do NOT proceed until I confirm it

Once confirmed, update these files with the real Razorpay URL:
- 09-access-delivery-file.txt: replace checkout URL placeholder
- 01-carrd-landing-page.md: replace CTA destination
- src/main.ts: replace all `https://veyo.shop` license alert URLs with the Razorpay link (there are 4 occurrences of the license alert string)

After updating main.ts, compile and push:
```powershell
cd C:\Users\bhave\OneDrive\Desktop\app\indieos-gst-engine
Remove-Item -Path "dist\*" -Recurse -Force -ErrorAction SilentlyContinue
npx tsc
Copy-Item "src\appsscript.json" "dist\appsscript.json" -Force
(Get-Content "dist\appsscript.json" -Raw) | Set-Content "dist\appsscript.json" -NoNewline
npx clasp push --force
```

Also copy updated files to C:\Users\bhave\OneDrive\Desktop\veyo\

---

### STEP 2: LANDING PAGE ON VEYO.SHOP

Since Bhavesh owns veyo.shop domain, build a landing page. Use Carrd.co (free tier) pointed to veyo.shop, OR if a static site is preferred, build an index.html.

Read 01-carrd-landing-page.md for all section copy. Build all 8 sections:
1. Hero (headline + subheadline + CTA button pointing to Razorpay link)
2. The Workflow
3. What the Engine Does (feature list)
4. How It Works (3 steps)
5. Product Demo (embed Loom video after Step 3)
6. Price and Access (₹1,499 early bird / ₹2,499 regular)
7. FAQ (5 questions from the file)
8. Footer (support email: bhaveshsingh3783@gmail.com, links to policies)

If building as HTML, save to C:\Users\bhave\OneDrive\Desktop\veyo\index.html

Update 09-access-delivery-file.txt with the live landing page URL.

---

### STEP 3: COVER IMAGE FOR COSMOFEED/RAZORPAY

Create a cover image using Canva (canva.com):
- Size: 1200x630px
- Background: dark blue (#1a1a2e)
- Main text: "IndieOS Compliance OS" (white, bold, large)
- Subtext: "GST Invoice + GSTR-1 Automation for Freelancers" (light gray)
- Price badge: "₹1,499" in orange circle
- Bottom: "Notion + Google Sheet | One-Time Purchase"
- Export as PNG
- Save to C:\Users\bhave\OneDrive\Desktop\veyo\cover.png

Upload this as the cover image wherever required.

---

### STEP 4: LEAD MAGNET PDF

Read 02-lead-magnet-tax-checklist.md. Convert it to a professional PDF:
- Use Canva or Google Docs
- Add a cover page: "Freelancer Tax Survival Checklist FY 2025-26"
- Format checkboxes, tables, and sections cleanly
- Add footer: "By Bhavesh Singh | veyo.shop | Not tax advice"
- Export as PDF
- Upload to Google Drive, set sharing to "Anyone with link can view"
- Save the share link

Update these files with the PDF link:
- 09-access-delivery-file.txt: replace PDF hosting link placeholder
- 10-email-sequence.md: replace checklist link in Email 1
- 01-carrd-landing-page.md: if lead magnet download section exists

---

### STEP 5: LOOM DEMO VIDEO

Read 03-loom-demo-script.md for the scene-by-scene script.

Requirements:
- Use a TEST Google account, NOT Bhavesh's personal one
- Use fictional client data only (fake names, fake GSTINs)
- Record screen at 1920x1080 minimum, zoom browser to 110-125%
- Hide bookmarks bar, close unnecessary tabs
- Keep under 5 minutes (Loom free limit)
- Follow all 7 scenes in order
- Do NOT show real GSTINs, emails, or financial data

After recording:
- Get the Loom share URL
- Update these files:
  - 09-access-delivery-file.txt: replace demo URL
  - 10-email-sequence.md: replace demo URL in Email 1
  - 01-carrd-landing-page.md: embed in Section 5
  - 08-beta-onboarding.md: replace demo link

---

### STEP 6: DELIVERY FILE FINALIZATION

Read 09-access-delivery-file.txt. By now you should have:
- Razorpay payment link
- Sheet copy link: https://docs.google.com/spreadsheets/d/1k5xzl4of1rFWsJ7WXG5U7xhCEsWKwqSGI6o-vVwD33U/copy
- Loom demo URL
- Lead magnet PDF URL
- Help page URL (from Step 8)

Fill in ALL placeholders. Remove any lines that say "pending" or "ADD". Save the finalized version.

This file will be delivered to buyers after purchase. If using Razorpay's automatic email, attach this content. If manual, send this file.

---

### STEP 7: EMAIL SEQUENCE SETUP

Read 10-email-sequence.md. This is a 4-email sequence:
- Email 1: Immediate (access links)
- Email 2: Day 1 (setup check)
- Email 3: Day 3 (GSTR-1 JSON review)
- Email 4: Day 7 (feedback request)

Replace all placeholders:
- {{ first_name }} → keep as template variable for your email platform
- ADD SENDER NAME → "Bhavesh Singh"
- All URLs → fill with actual links from previous steps
- Support address → bhaveshsingh3783@gmail.com

Set up in whichever email platform is available (ConvertKit free tier, MailerLite free tier, or manually prepare for sending). If no email platform is set up yet, save the finalized copy and report that email automation needs manual setup.

---

### STEP 8: HELP CENTER / FAQ PAGE

Read 11-help-center-faq.md. Create a public Notion page or add to veyo.shop:
- If Notion: create page, publish to web, get share link
- If website: create faq.html in C:\Users\bhave\OneDrive\Desktop\veyo\

Replace placeholder: support email → bhaveshsingh3783@gmail.com

Update these files with the help URL:
- 09-access-delivery-file.txt
- 10-email-sequence.md (all 4 emails)
- 08-beta-onboarding.md

---

### STEP 9: LEGAL POLICIES

Read 12-legal-policies.md. Fill in all REQUIRED fields:
- Provider legal name: Bhavesh Singh
- Business address: Use city/state (ask me if unsure, or use "India")
- Support/privacy contact: bhaveshsingh3783@gmail.com
- Effective date: Today's date
- Governing law: India
- License duration: 1 year (matches activateLicense function)
- Refund policy: Digital product, no refund unless defective (as stated in file)

Create as a public page (Notion or veyo.shop/legal.html). Update 01-carrd-landing-page.md footer with the policy URL.

---

### STEP 10: BETA ONBOARDING DOC

Read 08-beta-onboarding.md. All placeholders should be filled by now. Create as a public Notion page or PDF. This is sent to beta testers.

Create a Tally.so form (tally.so, free) for feedback with these questions:
1. "What step did you test?" (text)
2. "What did you expect to happen?" (text)
3. "What actually happened?" (text)
4. "Rate the experience 1-10" (number scale)
5. "Any suggestions?" (text)
6. "Can we use your feedback as a testimonial?" (yes/no)

Get the Tally form URL. Update 08-beta-onboarding.md and 10-email-sequence.md Email 4 with the form link.

---

### STEP 11: SOCIAL MEDIA CONTENT PREPARATION

Read these files and prepare them for posting. Replace all placeholders with actual URLs:

**04-linkedin-launch-post.md:**
- Replace product URL with veyo.shop
- Replace support contact with bhaveshsingh3783@gmail.com
- DO NOT POST yet — save as ready-to-paste

**05-twitter-thread.md:**
- Replace product URL with veyo.shop
- Replace contact with profile URL
- DO NOT POST yet — save as ready-to-paste

**06-reddit-draft.md:**
- Replace demo URL with Loom link
- DO NOT POST yet — save as ready-to-paste

**07-dm-templates.md:**
- Replace demo URL with Loom link
- Prepare 5 personalized versions with different opening lines
- DO NOT SEND yet — save as ready-to-send

Report to me when all social content is prepared. I will tell you when to post/send.

---

### STEP 12: UPDATE APPS SCRIPT WITH RAZORPAY LINK

After Razorpay link is confirmed in Step 1, update the license gate alerts in main.ts. There are 4 functions with license alerts:
- createInvoice()
- generatePDF()
- sendEmail()
- prepareGSTR1()

Each has: `SpreadsheetApp.getUi().alert('License Invalid. Purchase at https://veyo.shop or contact bhaveshsingh3783@gmail.com')`

Update the URL to the actual Razorpay payment link. Then compile and push:
```powershell
cd C:\Users\bhave\OneDrive\Desktop\app\indieos-gst-engine
Remove-Item -Path "dist\*" -Recurse -Force -ErrorAction SilentlyContinue
npx tsc
Copy-Item "src\appsscript.json" "dist\appsscript.json" -Force
(Get-Content "dist\appsscript.json" -Raw) | Set-Content "dist\appsscript.json" -NoNewline
npx clasp push --force
```

Also sync to C:\Users\bhave\OneDrive\Desktop\veyo\

---

### STEP 13: GIT COMMIT

After all changes:
```powershell
cd C:\Users\bhave\OneDrive\Desktop\app\indieos-gst-engine
git add .
git commit -m "Launch prep: Razorpay integration, content finalized, legal policies"
```

---

### STEP 14: FINAL SYNC TO VEYO FOLDER

Copy everything to the deploy folder:
```powershell
Copy-Item -Path "C:\Users\bhave\OneDrive\Desktop\app\indieos-gst-engine\*" -Destination "C:\Users\bhave\OneDrive\Desktop\veyo\" -Recurse -Force
```

---

## CRITICAL RULES

1. **ASK BEFORE:** Publishing any social media post, sending any DM, making any payment, activating any webhook, or doing anything irreversible.
2. **NEVER:** Share passwords, API keys, or credentials in chat. Use authenticated flows.
3. **USE EXACT COPY:** Read the content files. Use the text as written. Do not rewrite marketing copy unless a placeholder requires filling.
4. **TEST DATA ONLY:** For Loom recording and any sheet testing, use fictional data. Never expose real GSTINs, bank details, or client info.
5. **REPORT PROGRESS:** After completing each step, tell me what was done and what the next step is.
6. **FILE PATHS ARE ABSOLUTE:** All paths start with C:\Users\bhave\ — use them exactly as written.
7. **POWERShell NOT BASH:** This is Windows. Use PowerShell commands (; instead of &&, Remove-Item instead of rm, Copy-Item instead of cp).
8. **DO NOT MODIFY APPS SCRIPT LOGIC:** Only update URL strings in license alerts. Do not change function logic.
9. **PLACEHOLDER REPLACEMENT:** Every file has placeholders marked with brackets or "ADD" or "REQUIRED". Fill ALL of them before considering a file complete.
10. **VERIFY AFTER PUSH:** After every clasp push, verify by reading dist/main.js to confirm changes compiled correctly.

---

## WHAT IS ALREADY DONE (DO NOT REDO)

- Apps Script engine (all functions built, tested, pushed)
- 12 content files written and saved
- Project structure created
- TypeScript compilation configured
- clasp authentication done
- Git initialized
- Sheet architecture (7 tabs + LICENSES + TEMPLATE_INVOICE)
- Notion workspace skeleton (6 pages linked)
- Domain purchased (veyo.shop)
- Razorpay account created and logged in
- Executive audit recommendations implemented (issueAndLog, dashboard, dropdowns, CSV export, no merged cells)

---

## START NOW

Begin with STEP 1 (Razorpay Payment Link). Read the relevant files, execute, and report back after each step. Do not batch multiple steps without my confirmation between them.

</content>