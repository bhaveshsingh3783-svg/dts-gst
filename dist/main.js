"use strict";
function onOpen() {
    const ui = SpreadsheetApp.getUi();
    ui.createMenu('Invoice Engine')
        .addItem('Issue & Log Invoice', 'issueAndLog')
        .addItem('Create Invoice Only', 'createInvoice')
        .addItem('Generate PDF', 'generatePDFPrompt')
        .addItem('Email PDF', 'sendEmailPrompt')
        .addSeparator()
        .addItem('Prepare GSTR-1', 'prepareGSTR1Prompt')
        .addItem('Export GSTR-1 CSV', 'exportGSTR1CSV')
        .addSeparator()
        .addItem('Setup Invoice Template', 'setupInvoiceTemplate')
        .addItem('Setup Data Validation', 'setupDataValidation')
        .addItem('Create Dashboard', 'createDashboard')
        .addItem('Validate Setup', 'validateSetup')
        .addSeparator()
        .addItem('Help / Docs', 'openHelp')
        .addItem('Telemetry', 'getTelemetry')
        .addToUi();
}
function validateGSTIN(gstin) {
    if (!gstin || typeof gstin !== 'string')
        return false;
    const regex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
    if (!regex.test(gstin))
        return false;
    const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let sum = 0;
    let factor = 1;
    for (let i = 0; i < 14; i++) {
        const idx = chars.indexOf(gstin[i].toUpperCase());
        if (idx === -1)
            return false;
        sum += idx * factor;
        factor = factor === 1 ? 2 : 1;
    }
    const remainder = sum % 36;
    const checkChar = chars[(36 - remainder) % 36];
    return checkChar === gstin[14].toUpperCase();
}
function amountInWords(num) {
    if (num === 0)
        return 'Zero Rupees Only';
    const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine',
        'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen',
        'Seventeen', 'Eighteen', 'Nineteen'];
    const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
    function convertGroup(n) {
        if (n === 0)
            return '';
        if (n < 20)
            return ones[n];
        if (n < 100)
            return tens[Math.floor(n / 10)] + (n % 10 !== 0 ? ' ' + ones[n % 10] : '');
        return ones[Math.floor(n / 100)] + ' Hundred' + (n % 100 !== 0 ? ' ' + convertGroup(n % 100) : '');
    }
    const intPart = Math.floor(Math.abs(num));
    const decPart = Math.round((Math.abs(num) - intPart) * 100);
    let result = '';
    const crore = Math.floor(intPart / 10000000);
    const lakh = Math.floor((intPart % 10000000) / 100000);
    const thousand = Math.floor((intPart % 100000) / 1000);
    const hundred = intPart % 1000;
    if (crore > 0)
        result += convertGroup(crore) + ' Crore ';
    if (lakh > 0)
        result += convertGroup(lakh) + ' Lakh ';
    if (thousand > 0)
        result += convertGroup(thousand) + ' Thousand ';
    if (hundred > 0)
        result += convertGroup(hundred);
    result = result.trim();
    if (decPart > 0) {
        result += ' and ' + convertGroup(decPart) + ' Paise';
    }
    return result + ' Rupees Only';
}
function getSetting(key) {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName('SETTINGS');
    if (!sheet)
        throw new Error('SETTINGS sheet not found');
    const data = sheet.getDataRange().getValues();
    for (let i = 0; i < data.length; i++) {
        if (String(data[i][0]).trim().toUpperCase() === key.trim().toUpperCase()) {
            return String(data[i][1]);
        }
    }
    return '';
}
function setSetting(key, value) {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName('SETTINGS');
    if (!sheet)
        throw new Error('SETTINGS sheet not found');
    const data = sheet.getDataRange().getValues();
    for (let i = 0; i < data.length; i++) {
        if (String(data[i][0]).trim().toUpperCase() === key.trim().toUpperCase()) {
            sheet.getRange(i + 1, 2).setValue(value);
            return;
        }
    }
    sheet.appendRow([key, value]);
}
function getClient(clientId) {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName('CLIENTS');
    if (!sheet)
        throw new Error('CLIENTS sheet not found');
    const data = sheet.getDataRange().getValues();
    const headers = data[0];
    for (let i = 1; i < data.length; i++) {
        if (String(data[i][0]).trim() === clientId.trim()) {
            const client = {};
            for (let j = 0; j < headers.length; j++) {
                client[String(headers[j]).trim()] = data[i][j];
            }
            return client;
        }
    }
    return null;
}
function getAllClientIds() {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName('CLIENTS');
    if (!sheet)
        return [];
    const data = sheet.getDataRange().getValues();
    const ids = [];
    for (let i = 1; i < data.length; i++) {
        const val = String(data[i][0]).trim();
        if (val)
            ids.push(val);
    }
    return ids;
}
function getAllHSNCodes() {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName('SERVICES');
    if (!sheet)
        return [];
    const data = sheet.getDataRange().getValues();
    const codes = [];
    for (let i = 1; i < data.length; i++) {
        const val = String(data[i][0]).trim();
        if (val)
            codes.push(val);
    }
    return codes;
}
function computeTax(qty, rate, gstRate, myState, clientState) {
    const taxableValue = qty * rate;
    const isInterState = myState !== clientState;
    let cgst = 0;
    let sgst = 0;
    let igst = 0;
    if (isInterState) {
        igst = Math.round(taxableValue * (gstRate / 100) * 100) / 100;
    }
    else {
        cgst = Math.round(taxableValue * ((gstRate / 2) / 100) * 100) / 100;
        sgst = Math.round(taxableValue * ((gstRate / 2) / 100) * 100) / 100;
    }
    const totalAmount = Math.round((taxableValue + cgst + sgst + igst) * 100) / 100;
    const pos = isInterState ? clientState : myState;
    return { taxableValue, cgst, sgst, igst, totalAmount, isInterState, pos };
}
function createInvoice() {
    try {
        if (!getUserLicense()) {
            SpreadsheetApp.getUi().alert('License Invalid. Purchase at https://rzp.io/rzp/Yp4xeHC or contact bhaveshsingh3783@gmail.com');
            return '';
        }
        const ss = SpreadsheetApp.getActiveSpreadsheet();
        const inputSheet = ss.getSheetByName('INVOICE_GEN');
        if (!inputSheet) {
            SpreadsheetApp.getUi().alert('INVOICE_GEN sheet not found.');
            return '';
        }
        const clientId = String(inputSheet.getRange('B2').getValue()).trim();
        const itemDesc = String(inputSheet.getRange('B3').getValue()).trim();
        const hsnCode = String(inputSheet.getRange('B4').getValue()).trim();
        const qty = Number(inputSheet.getRange('B5').getValue()) || 0;
        const rate = Number(inputSheet.getRange('B6').getValue()) || 0;
        const gstRate = Number(inputSheet.getRange('B7').getValue()) || 18;
        if (!clientId || !itemDesc || !hsnCode || qty <= 0 || rate <= 0) {
            SpreadsheetApp.getUi().alert('Please fill all required fields (Client ID, Description, HSN, Qty, Rate).');
            return '';
        }
        const client = getClient(clientId);
        if (!client) {
            SpreadsheetApp.getUi().alert('Client ID not found in CLIENTS sheet.');
            return '';
        }
        const myState = getSetting('My_State_Code');
        const prefix = getSetting('Invoice_Prefix') || 'INV';
        const nextNum = Number(getSetting('Next_Invoice_Num')) || 1;
        if (!myState) {
            SpreadsheetApp.getUi().alert('My_State_Code not set in SETTINGS.');
            return '';
        }
        const clientState = String(client['State_Code'] || '').trim();
        const invoiceNum = prefix + '-' + String(nextNum).padStart(4, '0');
        const invoiceDate = new Date();
        const tax = computeTax(qty, rate, gstRate, myState, clientState);
        const lock = LockService.getDocumentLock();
        lock.waitLock(10000);
        try {
            const logSheet = ss.getSheetByName('INVOICE_LOG');
            if (!logSheet)
                throw new Error('INVOICE_LOG sheet not found');
            logSheet.appendRow([
                invoiceNum,
                invoiceDate,
                clientId,
                String(client['Name'] || ''),
                itemDesc,
                hsnCode,
                qty,
                rate,
                tax.taxableValue,
                tax.cgst,
                tax.sgst,
                tax.igst,
                tax.totalAmount,
                'Issued',
                false,
                tax.pos
            ]);
            setSetting('Next_Invoice_Num', nextNum + 1);
            inputSheet.getRange('B3:B7').clearContent();
            const props = PropertiesService.getScriptProperties();
            const count = Number(props.getProperty('total_invoices') || '0') + 1;
            props.setProperty('total_invoices', String(count));
            SpreadsheetApp.getUi().alert('Invoice Created: ' + invoiceNum);
            return invoiceNum;
        }
        finally {
            lock.releaseLock();
        }
    }
    catch (e) {
        console.error('createInvoice error:', e.message, e.stack);
        SpreadsheetApp.getUi().alert('Error creating invoice: ' + e.message);
        return '';
    }
}
function issueAndLog() {
    try {
        if (!getUserLicense()) {
            SpreadsheetApp.getUi().alert('License Invalid. Purchase at https://rzp.io/rzp/Yp4xeHC or contact bhaveshsingh3783@gmail.com');
            return;
        }
        const invoiceNum = createInvoice();
        if (!invoiceNum)
            return;
        generatePDF(invoiceNum);
        const ss = SpreadsheetApp.getActiveSpreadsheet();
        const logSheet = ss.getSheetByName('INVOICE_LOG');
        if (!logSheet)
            return;
        const data = logSheet.getDataRange().getValues();
        for (let i = 1; i < data.length; i++) {
            if (String(data[i][0]).trim() === invoiceNum && String(data[i][13]) === 'Generated') {
                const clientId = String(data[i][2]);
                const client = getClient(clientId);
                if (client && client['Email']) {
                    sendEmail(invoiceNum);
                }
                break;
            }
        }
    }
    catch (e) {
        console.error('issueAndLog error:', e.message, e.stack);
        SpreadsheetApp.getUi().alert('Error in Issue & Log: ' + e.message);
    }
}
function generatePDFPrompt() {
    const ui = SpreadsheetApp.getUi();
    const response = ui.prompt('Generate PDF', 'Enter Invoice Number:', ui.ButtonSet.OK_CANCEL);
    if (response.getSelectedButton() === ui.Button.OK) {
        generatePDF(response.getResponseText().trim());
    }
}
function sendEmailPrompt() {
    const ui = SpreadsheetApp.getUi();
    const response = ui.prompt('Email PDF', 'Enter Invoice Number:', ui.ButtonSet.OK_CANCEL);
    if (response.getSelectedButton() === ui.Button.OK) {
        sendEmail(response.getResponseText().trim());
    }
}
function prepareGSTR1Prompt() {
    const ui = SpreadsheetApp.getUi();
    const response = ui.prompt('Prepare GSTR-1', 'Enter period (YYYY-MM):', ui.ButtonSet.OK_CANCEL);
    if (response.getSelectedButton() === ui.Button.OK) {
        prepareGSTR1(response.getResponseText().trim());
    }
}
function generatePDF(invoiceNum) {
    try {
        if (!getUserLicense()) {
            SpreadsheetApp.getUi().alert('License Invalid. Purchase at https://rzp.io/rzp/Yp4xeHC or contact bhaveshsingh3783@gmail.com');
            return;
        }
        const ss = SpreadsheetApp.getActiveSpreadsheet();
        const logSheet = ss.getSheetByName('INVOICE_LOG');
        if (!logSheet)
            throw new Error('INVOICE_LOG not found');
        const data = logSheet.getDataRange().getValues();
        let rowIndex = -1;
        for (let i = 1; i < data.length; i++) {
            if (String(data[i][0]).trim() === invoiceNum) {
                rowIndex = i;
                break;
            }
        }
        if (rowIndex === -1) {
            SpreadsheetApp.getUi().alert('Invoice not found: ' + invoiceNum);
            return;
        }
        const row = data[rowIndex];
        const clientId = String(row[2]);
        const client = getClient(clientId);
        const templateSheet = ss.getSheetByName('TEMPLATE_INVOICE');
        if (!templateSheet)
            throw new Error('TEMPLATE_INVOICE not found. Run Setup Invoice Template first.');
        templateSheet.showSheet();
        templateSheet.getRange('E2').setValue(row[0]);
        templateSheet.getRange('E3').setValue(Utilities.formatDate(new Date(row[1]), Session.getScriptTimeZone(), 'dd-MM-yyyy'));
        templateSheet.getRange('E4').setValue(row[15] || '');
        templateSheet.getRange('B2').setValue(getSetting('My_Name'));
        templateSheet.getRange('B3').setValue(getSetting('My_GSTIN'));
        templateSheet.getRange('B4').setValue(getSetting('My_Address'));
        templateSheet.getRange('B6').setValue(row[3]);
        templateSheet.getRange('B7').setValue(client ? (client['GSTIN'] || '') : '');
        templateSheet.getRange('B8').setValue(clientId);
        templateSheet.getRange(11, 1).setValue(1);
        templateSheet.getRange(11, 2).setValue(row[4]);
        templateSheet.getRange(11, 3).setValue(row[5]);
        templateSheet.getRange(11, 4).setValue(row[6]);
        templateSheet.getRange(11, 5).setValue(row[7]);
        templateSheet.getRange(11, 6).setValue(row[8]);
        templateSheet.getRange(11, 7).setValue(row[9]);
        templateSheet.getRange(11, 8).setValue(row[10]);
        templateSheet.getRange(11, 9).setValue(row[11]);
        templateSheet.getRange(11, 10).setValue(row[12]);
        templateSheet.getRange('B13').setValue(row[9]);
        templateSheet.getRange('B14').setValue(row[10]);
        templateSheet.getRange('B15').setValue(row[11]);
        templateSheet.getRange('B16').setValue(row[12]);
        templateSheet.getRange('B18').setValue(amountInWords(Number(row[12])));
        templateSheet.getRange('B21').setValue(getSetting('Bank_Name'));
        templateSheet.getRange('B22').setValue(getSetting('Bank_Account'));
        templateSheet.getRange('B23').setValue(getSetting('Bank_IFSC'));
        templateSheet.getRange('B24').setValue(getSetting('UPI_ID'));
        SpreadsheetApp.flush();
        const folderName = 'IndieOS_Invoices';
        const yearMonth = Utilities.formatDate(new Date(row[1]), Session.getScriptTimeZone(), 'yyyy-MM');
        let rootFolder;
        const folders = DriveApp.getFoldersByName(folderName);
        if (folders.hasNext()) {
            rootFolder = folders.next();
        }
        else {
            rootFolder = DriveApp.createFolder(folderName);
        }
        let subFolder;
        const subFolders = rootFolder.getFoldersByName(yearMonth);
        if (subFolders.hasNext()) {
            subFolder = subFolders.next();
        }
        else {
            subFolder = rootFolder.createFolder(yearMonth);
        }
        const url = 'https://docs.google.com/spreadsheets/d/' + ss.getId() + '/export?' +
            'exportFormat=pdf&format=pdf' +
            '&gid=' + templateSheet.getSheetId() +
            '&fitw=true&portrait=true' +
            '&top_margin=0.5&bottom_margin=0.5&left_margin=0.5&right_margin=0.5';
        const token = ScriptApp.getOAuthToken();
        const response = UrlFetchApp.fetch(url, {
            headers: { 'Authorization': 'Bearer ' + token }
        });
        const blob = response.getBlob();
        const safeClientName = String(row[3]).replace(/[^a-zA-Z0-9]/g, '_');
        const fileName = invoiceNum + '_' + safeClientName + '.pdf';
        blob.setName(fileName);
        const file = subFolder.createFile(blob);
        logSheet.getRange(rowIndex + 1, 14).setValue('Generated');
        if (logSheet.getMaxColumns() >= 17) {
            logSheet.getRange(rowIndex + 1, 17).setValue(file.getUrl());
        }
        templateSheet.hideSheet();
        SpreadsheetApp.getUi().alert('PDF Generated: ' + fileName + '\nSaved to Drive > ' + folderName + '/' + yearMonth);
    }
    catch (e) {
        console.error('generatePDF error:', e.message, e.stack);
        SpreadsheetApp.getUi().alert('Error generating PDF: ' + e.message);
    }
}
function sendEmail(invoiceNum) {
    try {
        if (!getUserLicense()) {
            SpreadsheetApp.getUi().alert('License Invalid. Purchase at https://rzp.io/rzp/Yp4xeHC or contact bhaveshsingh3783@gmail.com');
            return;
        }
        const ss = SpreadsheetApp.getActiveSpreadsheet();
        const logSheet = ss.getSheetByName('INVOICE_LOG');
        if (!logSheet)
            throw new Error('INVOICE_LOG not found');
        const data = logSheet.getDataRange().getValues();
        let rowIndex = -1;
        for (let i = 1; i < data.length; i++) {
            if (String(data[i][0]).trim() === invoiceNum) {
                rowIndex = i;
                break;
            }
        }
        if (rowIndex === -1) {
            SpreadsheetApp.getUi().alert('Invoice not found: ' + invoiceNum);
            return;
        }
        const row = data[rowIndex];
        const status = String(row[13]);
        if (status !== 'Generated' && status !== 'Sent') {
            SpreadsheetApp.getUi().alert('Generate PDF first for invoice: ' + invoiceNum);
            return;
        }
        const clientId = String(row[2]);
        const client = getClient(clientId);
        if (!client || !client['Email']) {
            SpreadsheetApp.getUi().alert('Client email not found for: ' + clientId);
            return;
        }
        const pdfUrl = logSheet.getMaxColumns() >= 17 ? String(row[16] || '') : '';
        if (!pdfUrl) {
            SpreadsheetApp.getUi().alert('PDF URL not found. Re-generate PDF first.');
            return;
        }
        const fileIdMatch = pdfUrl.match(/[-\w]{25,}/);
        if (!fileIdMatch)
            throw new Error('Could not extract file ID from URL: ' + pdfUrl);
        const file = DriveApp.getFileById(fileIdMatch[0]);
        const blob = file.getBlob();
        const myName = getSetting('My_Name') || 'Freelancer';
        const totalAmount = Number(row[12]).toFixed(2);
        const htmlBody = '<div style="font-family: Arial, sans-serif; max-width: 600px;">' +
            '<p>Dear ' + String(row[3]) + ',</p>' +
            '<p>Please find attached invoice <strong>' + invoiceNum + '</strong>.</p>' +
            '<table style="border-collapse: collapse; margin: 10px 0;">' +
            '<tr><td style="padding: 4px 12px; border: 1px solid #ddd;"><strong>Invoice No</strong></td><td style="padding: 4px 12px; border: 1px solid #ddd;">' + invoiceNum + '</td></tr>' +
            '<tr><td style="padding: 4px 12px; border: 1px solid #ddd;"><strong>Date</strong></td><td style="padding: 4px 12px; border: 1px solid #ddd;">' + Utilities.formatDate(new Date(row[1]), Session.getScriptTimeZone(), 'dd-MM-yyyy') + '</td></tr>' +
            '<tr><td style="padding: 4px 12px; border: 1px solid #ddd;"><strong>Total Amount</strong></td><td style="padding: 4px 12px; border: 1px solid #ddd;">INR ' + totalAmount + '</td></tr>' +
            '</table>' +
            '<p>Kindly process the payment at your earliest convenience.</p>' +
            '<p>Regards,<br><strong>' + myName + '</strong></p>' +
            '</div>';
        GmailApp.sendEmail(String(client['Email']), 'Invoice ' + invoiceNum + ' from ' + myName, 'Please open this email in an HTML-compatible client to view the invoice.', {
            htmlBody: htmlBody,
            attachments: [blob]
        });
        logSheet.getRange(rowIndex + 1, 14).setValue('Sent');
        SpreadsheetApp.getUi().alert('Email sent for invoice: ' + invoiceNum + ' to ' + client['Email']);
    }
    catch (e) {
        console.error('sendEmail error:', e.message, e.stack);
        SpreadsheetApp.getUi().alert('Error sending email: ' + e.message);
    }
}
function prepareGSTR1(period) {
    try {
        if (!getUserLicense()) {
            SpreadsheetApp.getUi().alert('License Invalid. Purchase at https://rzp.io/rzp/Yp4xeHC or contact bhaveshsingh3783@gmail.com');
            return;
        }
        const ss = SpreadsheetApp.getActiveSpreadsheet();
        const logSheet = ss.getSheetByName('INVOICE_LOG');
        if (!logSheet)
            throw new Error('INVOICE_LOG not found');
        const periodParts = period.split('-');
        if (periodParts.length !== 2) {
            SpreadsheetApp.getUi().alert('Invalid period format. Use YYYY-MM (e.g., 2026-09).');
            return;
        }
        const targetYear = Number(periodParts[0]);
        const targetMonth = Number(periodParts[1]);
        const fp = String(targetMonth).padStart(2, '0') + String(targetYear);
        const data = logSheet.getDataRange().getValues();
        const invoices = [];
        const errors = [];
        for (let i = 1; i < data.length; i++) {
            const row = data[i];
            const invDate = new Date(row[1]);
            const status = String(row[13]);
            const reported = row[14];
            if (invDate.getFullYear() === targetYear &&
                (invDate.getMonth() + 1) === targetMonth &&
                status !== 'Cancelled' &&
                !reported) {
                const clientId = String(row[2]);
                const client = getClient(clientId);
                if (!client) {
                    errors.push('Row ' + (i + 1) + ': Client not found - ' + clientId);
                    continue;
                }
                const clientGstin = String(client['GSTIN'] || '').trim();
                const pos = String(row[15] || '').trim();
                const hsn = String(row[5]).trim();
                const taxableValue = Number(row[8]);
                const cgst = Number(row[9]);
                const sgst = Number(row[10]);
                const igst = Number(row[11]);
                const gstRate = taxableValue > 0
                    ? (igst > 0 ? Math.round((igst / taxableValue) * 10000) / 100 : Math.round(((cgst + sgst) / taxableValue) * 10000) / 100)
                    : 0;
                if (!clientGstin) {
                    errors.push('Row ' + (i + 1) + ': Missing GSTIN for client ' + clientId);
                    continue;
                }
                if (!hsn) {
                    errors.push('Row ' + (i + 1) + ': Missing HSN code');
                    continue;
                }
                if (!pos) {
                    errors.push('Row ' + (i + 1) + ': Missing Place of Supply');
                    continue;
                }
                invoices.push({
                    rowNum: i + 1,
                    invNum: String(row[0]),
                    invDate: Utilities.formatDate(invDate, Session.getScriptTimeZone(), 'dd-MM-yyyy'),
                    invValue: Math.round((taxableValue + cgst + sgst + igst) * 100) / 100,
                    ctin: clientGstin,
                    pos: pos,
                    hsn: hsn,
                    taxableValue: Math.round(taxableValue * 100) / 100,
                    cgst: Math.round(cgst * 100) / 100,
                    sgst: Math.round(sgst * 100) / 100,
                    igst: Math.round(igst * 100) / 100,
                    rate: gstRate
                });
            }
        }
        if (invoices.length === 0) {
            SpreadsheetApp.getUi().alert('No unreported invoices found for period: ' + period + (errors.length > 0 ? '\n\nErrors:\n' + errors.join('\n') : ''));
            return;
        }
        const b2bMap = {};
        for (const inv of invoices) {
            if (!b2bMap[inv.ctin]) {
                b2bMap[inv.ctin] = {
                    ctin: inv.ctin,
                    inv: []
                };
            }
            b2bMap[inv.ctin].inv.push({
                inum: inv.invNum,
                idt: inv.invDate,
                val: inv.invValue,
                pos: inv.pos,
                rchrg: 'N',
                inv_typ: 'R',
                itm: [{
                        num: 1,
                        itm_det: {
                            rt: inv.rate,
                            txval: inv.taxableValue,
                            csamt: 0,
                            camt: inv.cgst,
                            samt: inv.sgst,
                            iamt: inv.igst
                        }
                    }]
            });
        }
        const myGstin = getSetting('My_GSTIN');
        const gstr1Json = {
            version: 'GST3.1.2',
            hash: 'hash',
            fp: fp,
            ctin: myGstin,
            b2b: Object.values(b2bMap)
        };
        const jsonString = JSON.stringify(gstr1Json, null, 2);
        const exportSheet = ss.getSheetByName('GSTR1_EXPORT');
        if (!exportSheet)
            throw new Error('GSTR1_EXPORT sheet not found');
        exportSheet.clear();
        exportSheet.getRange(1, 1, 1, 3).setValues([['Invoice Numbers', 'JSON Output', 'Status']]);
        exportSheet.getRange('1:1').setFontWeight('bold');
        const invNums = invoices.map(function (inv) { return inv.invNum; }).join(', ');
        exportSheet.getRange(2, 1).setValue(invNums);
        exportSheet.getRange(2, 2).setValue(jsonString);
        exportSheet.getRange(2, 3).setValue('Ready');
        exportSheet.setColumnWidth(2, 500);
        for (const inv of invoices) {
            logSheet.getRange(inv.rowNum, 15).setValue(true);
        }
        if (errors.length > 0) {
            exportSheet.getRange(3, 1).setValue('ERRORS');
            exportSheet.getRange(3, 2).setValue(errors.join('\n'));
        }
        SpreadsheetApp.getUi().alert('GSTR-1 prepared: ' + invoices.length + ' invoices for ' + period + '.\nCopy JSON from GSTR1_EXPORT tab and import in GST Offline Tool.' +
            (errors.length > 0 ? '\n\n' + errors.length + ' validation errors logged.' : ''));
    }
    catch (e) {
        console.error('prepareGSTR1 error:', e.message, e.stack);
        SpreadsheetApp.getUi().alert('Error preparing GSTR-1: ' + e.message);
    }
}
function exportGSTR1CSV() {
    try {
        if (!getUserLicense()) {
            SpreadsheetApp.getUi().alert('License Invalid. Purchase at https://rzp.io/rzp/Yp4xeHC or contact bhaveshsingh3783@gmail.com');
            return;
        }
        const ss = SpreadsheetApp.getActiveSpreadsheet();
        const logSheet = ss.getSheetByName('INVOICE_LOG');
        if (!logSheet)
            throw new Error('INVOICE_LOG not found');
        const data = logSheet.getDataRange().getValues();
        const csvRows = [];
        csvRows.push(['GSTIN/UIN of Recipient', 'Invoice Number', 'Invoice Date', 'Invoice Value', 'Place of Supply', 'Supply Attract Reverse Charge', 'Invoice Type', 'Item Number', 'HSN/SAC', 'Taxable Value', 'Integrated Tax', 'Central Tax', 'State/UT Tax', 'Cess']);
        for (let i = 1; i < data.length; i++) {
            const row = data[i];
            const status = String(row[13]);
            if (status === 'Cancelled')
                continue;
            const clientId = String(row[2]);
            const client = getClient(clientId);
            const clientGstin = client ? String(client['GSTIN'] || '') : '';
            const invDate = Utilities.formatDate(new Date(row[1]), Session.getScriptTimeZone(), 'dd-MM-yyyy');
            csvRows.push([
                clientGstin,
                String(row[0]),
                invDate,
                String(row[12]),
                String(row[15] || ''),
                'N',
                'R',
                '1',
                String(row[5]),
                String(row[8]),
                String(row[11]),
                String(row[9]),
                String(row[10]),
                '0'
            ]);
        }
        const csvContent = csvRows.map(function (r) { return r.join(','); }).join('\n');
        const folderName = 'IndieOS_Invoices';
        let rootFolder;
        const folders = DriveApp.getFoldersByName(folderName);
        if (folders.hasNext()) {
            rootFolder = folders.next();
        }
        else {
            rootFolder = DriveApp.createFolder(folderName);
        }
        const blob = Utilities.newBlob(csvContent, 'text/csv', 'GSTR1_B2B_Export_' + Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyyMMdd') + '.csv');
        rootFolder.createFile(blob);
        SpreadsheetApp.getUi().alert('GSTR-1 CSV exported to Drive > ' + folderName + '\nImport this CSV into the GST Offline Tool or GSP software.');
    }
    catch (e) {
        console.error('exportGSTR1CSV error:', e.message, e.stack);
        SpreadsheetApp.getUi().alert('Error exporting CSV: ' + e.message);
    }
}
function validateSetup() {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const requiredSheets = ['SETTINGS', 'CLIENTS', 'SERVICES', 'INVOICE_GEN', 'INVOICE_LOG', 'GSTR1_EXPORT', 'ADVANCE_TAX', 'LICENSES'];
    const missing = [];
    for (const name of requiredSheets) {
        if (!ss.getSheetByName(name)) {
            missing.push(name);
        }
    }
    if (missing.length > 0) {
        SpreadsheetApp.getUi().alert('Missing sheets: ' + missing.join(', '));
    }
    else {
        const myGstin = getSetting('My_GSTIN');
        const myState = getSetting('My_State_Code');
        const issues = [];
        if (!myGstin)
            issues.push('My_GSTIN not set');
        if (!myState)
            issues.push('My_State_Code not set');
        if (myGstin && !validateGSTIN(myGstin))
            issues.push('My_GSTIN is invalid');
        if (issues.length > 0) {
            SpreadsheetApp.getUi().alert('Setup Issues:\n' + issues.join('\n'));
        }
        else {
            SpreadsheetApp.getUi().alert('Setup validated successfully.');
        }
    }
}
function getUserLicense() {
    const email = Session.getActiveUser().getEmail();
    if (!email)
        return false;
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName('LICENSES');
    if (!sheet)
        return false;
    const data = sheet.getDataRange().getValues();
    const now = new Date();
    for (let i = 1; i < data.length; i++) {
        const rowEmail = String(data[i][1]).trim().toLowerCase();
        const validUntil = new Date(data[i][2]);
        const status = String(data[i][3]).trim();
        if (rowEmail === email.toLowerCase() && status === 'Active' && validUntil >= now) {
            return true;
        }
    }
    return false;
}
function VALIDATE_GSTIN(gstin) {
    return validateGSTIN(gstin);
}
function AMOUNT_IN_WORDS(num) {
    return amountInWords(num);
}
function activateLicense(key, email) {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName('LICENSES');
    if (!sheet) {
        sheet = ss.insertSheet('LICENSES');
        sheet.appendRow(['Key', 'Email', 'Valid_Until', 'Status']);
    }
    const validUntil = new Date();
    validUntil.setFullYear(validUntil.getFullYear() + 1);
    sheet.appendRow([key, email, validUntil, 'Active']);
    SpreadsheetApp.getUi().alert('License activated for: ' + email);
}
function openHelp() {
    SpreadsheetApp.getUi().alert('Help & Documentation:\nhttps://veyo.shop\n\nSupport: bhaveshsingh3783@gmail.com');
}
function getTelemetry() {
    const props = PropertiesService.getScriptProperties();
    const count = props.getProperty('total_invoices') || '0';
    SpreadsheetApp.getUi().alert('Total invoices created: ' + count);
}
function setupDataValidation() {
    try {
        const ss = SpreadsheetApp.getActiveSpreadsheet();
        const inputSheet = ss.getSheetByName('INVOICE_GEN');
        if (!inputSheet) {
            SpreadsheetApp.getUi().alert('INVOICE_GEN sheet not found.');
            return;
        }
        const clientIds = getAllClientIds();
        if (clientIds.length > 0) {
            const clientRule = SpreadsheetApp.newDataValidation()
                .requireValueInList(clientIds, true)
                .setAllowInvalid(false)
                .build();
            inputSheet.getRange('B2').setDataValidation(clientRule);
        }
        const hsnCodes = getAllHSNCodes();
        if (hsnCodes.length > 0) {
            const hsnRule = SpreadsheetApp.newDataValidation()
                .requireValueInList(hsnCodes, true)
                .setAllowInvalid(false)
                .build();
            inputSheet.getRange('B4').setDataValidation(hsnRule);
        }
        SpreadsheetApp.getUi().alert('Data validation dropdowns applied.\nClient ID (B2): ' + clientIds.length + ' options\nHSN/SAC (B4): ' + hsnCodes.length + ' options');
    }
    catch (e) {
        console.error('setupDataValidation error:', e.message, e.stack);
        SpreadsheetApp.getUi().alert('Error setting up validation: ' + e.message);
    }
}
function createDashboard() {
    try {
        const ss = SpreadsheetApp.getActiveSpreadsheet();
        let dash = ss.getSheetByName('DASHBOARD');
        if (dash) {
            dash.clear();
        }
        else {
            dash = ss.insertSheet('DASHBOARD');
        }
        dash.getRange('A1').setValue('IndieOS Dashboard');
        dash.getRange('A1').setFontSize(16).setFontWeight('bold');
        dash.getRange('A3').setValue('Metric');
        dash.getRange('B3').setValue('Value');
        dash.getRange('A3:B3').setFontWeight('bold').setBackground('#1a73e8').setFontColor('#ffffff');
        dash.getRange('A4').setValue('Total Revenue (All Time)');
        dash.getRange('B4').setFormula('=IFERROR(SUM(INVOICE_LOG!M2:M), 0)');
        dash.getRange('A5').setValue('Total Invoices Issued');
        dash.getRange('B5').setFormula('=IFERROR(COUNTA(INVOICE_LOG!A2:A)-1, 0)');
        dash.getRange('A6').setValue('Outstanding (Draft/Generated)');
        dash.getRange('B6').setFormula('=IFERROR(SUMIFS(INVOICE_LOG!M2:M, INVOICE_LOG!N2:N, "<>Sent", INVOICE_LOG!N2:N, "<>Cancelled"), 0)');
        dash.getRange('A7').setValue('Total CGST Collected');
        dash.getRange('B7').setFormula('=IFERROR(SUM(INVOICE_LOG!J2:J), 0)');
        dash.getRange('A8').setValue('Total SGST Collected');
        dash.getRange('B8').setFormula('=IFERROR(SUM(INVOICE_LOG!K2:K), 0)');
        dash.getRange('A9').setValue('Total IGST Collected');
        dash.getRange('B9').setFormula('=IFERROR(SUM(INVOICE_LOG!L2:L), 0)');
        dash.getRange('A10').setValue('Current Month Revenue');
        dash.getRange('B10').setFormula('=IFERROR(SUMPRODUCT((MONTH(INVOICE_LOG!B2:B)=MONTH(TODAY()))*(YEAR(INVOICE_LOG!B2:B)=YEAR(TODAY()))*INVOICE_LOG!M2:M), 0)');
        dash.getRange('A11').setValue('Section 44ADA Presumptive Income (50%)');
        dash.getRange('B11').setFormula('=IFERROR(B4*0.5, 0)');
        dash.getRange('A12').setValue('Unique Clients');
        dash.getRange('B12').setFormula('=IFERROR(COUNTUNIQUE(INVOICE_LOG!C2:C), 0)');
        dash.getRange('A4:B12').setNumberFormat('[$INR] #,##0.00');
        dash.getRange('B5').setNumberFormat('#,##0');
        dash.getRange('B11').setNumberFormat('[$INR] #,##0.00');
        dash.getRange('B12').setNumberFormat('#,##0');
        dash.setColumnWidth(1, 280);
        dash.setColumnWidth(2, 150);
        dash.getRange('A4:B12').setBorder(true, true, true, true, true, true);
        if (ss.getActiveSheet().getName() !== 'DASHBOARD') {
            ss.setActiveSheet(dash);
        }
        SpreadsheetApp.getUi().alert('DASHBOARD created with live formulas pulling from INVOICE_LOG.');
    }
    catch (e) {
        console.error('createDashboard error:', e.message, e.stack);
        SpreadsheetApp.getUi().alert('Error creating dashboard: ' + e.message);
    }
}
function setupInvoiceTemplate() {
    try {
        const ss = SpreadsheetApp.getActiveSpreadsheet();
        let tpl = ss.getSheetByName('TEMPLATE_INVOICE');
        if (tpl) {
            ss.deleteSheet(tpl);
        }
        tpl = ss.insertSheet('TEMPLATE_INVOICE');
        tpl.getRange('A1').setValue('TAX INVOICE');
        tpl.getRange('A1').setFontSize(18).setFontWeight('bold').setHorizontalAlignment('center');
        tpl.getRange('A2').setValue('Supplier Name:');
        tpl.getRange('B2').setValue('');
        tpl.getRange('A3').setValue('Supplier GSTIN:');
        tpl.getRange('B3').setValue('');
        tpl.getRange('A4').setValue('Supplier Address:');
        tpl.getRange('B4').setValue('');
        tpl.getRange('D2').setValue('Invoice No:');
        tpl.getRange('E2').setValue('');
        tpl.getRange('D3').setValue('Invoice Date:');
        tpl.getRange('E3').setValue('');
        tpl.getRange('D4').setValue('Place of Supply:');
        tpl.getRange('E4').setValue('');
        tpl.getRange('A6').setValue('Recipient Name:');
        tpl.getRange('B6').setValue('');
        tpl.getRange('A7').setValue('Recipient GSTIN:');
        tpl.getRange('B7').setValue('');
        tpl.getRange('A8').setValue('Client ID:');
        tpl.getRange('B8').setValue('');
        const headers = ['Sr', 'Description', 'HSN/SAC', 'Qty', 'Rate', 'Taxable Value', 'CGST', 'SGST', 'IGST', 'Total'];
        tpl.getRange(10, 1, 1, headers.length).setValues([headers]);
        tpl.getRange('A12').setValue('Tax Summary:');
        tpl.getRange('A13').setValue('CGST:');
        tpl.getRange('B13').setValue('');
        tpl.getRange('A14').setValue('SGST:');
        tpl.getRange('B14').setValue('');
        tpl.getRange('A15').setValue('IGST:');
        tpl.getRange('B15').setValue('');
        tpl.getRange('A16').setValue('Total Amount:');
        tpl.getRange('B16').setValue('');
        tpl.getRange('A18').setValue('Amount in Words:');
        tpl.getRange('B18').setValue('');
        tpl.getRange('A20').setValue('Bank Details:');
        tpl.getRange('A21').setValue('Bank Name:');
        tpl.getRange('B21').setValue('');
        tpl.getRange('A22').setValue('Account No:');
        tpl.getRange('B22').setValue('');
        tpl.getRange('A23').setValue('IFSC:');
        tpl.getRange('B23').setValue('');
        tpl.getRange('A24').setValue('UPI ID:');
        tpl.getRange('B24').setValue('');
        tpl.getRange('A26').setValue('Terms & Conditions:');
        tpl.getRange('A27').setValue('Payment due within 30 days.');
        tpl.getRange('E27').setValue('Authorized Signatory');
        tpl.setColumnWidth(1, 50);
        tpl.setColumnWidth(2, 200);
        tpl.setColumnWidth(3, 100);
        tpl.setColumnWidth(4, 80);
        tpl.setColumnWidth(5, 80);
        tpl.setColumnWidth(6, 120);
        tpl.setColumnWidth(7, 80);
        tpl.setColumnWidth(8, 80);
        tpl.setColumnWidth(9, 80);
        tpl.setColumnWidth(10, 100);
        const labelRanges = ['A2:A4', 'A6:A8', 'A12:A16', 'A18', 'A20:A24', 'A26:A27'];
        for (const rangeStr of labelRanges) {
            tpl.getRange(rangeStr).setFontWeight('bold');
        }
        const headerRange = tpl.getRange('A10:J10');
        headerRange.setFontWeight('bold').setBackground('#f3f3f3').setHorizontalAlignment('center');
        tpl.getRange('A10:J10').setBorder(true, true, true, true, true, true);
        tpl.getRange('A2:E4').setBorder(true, true, true, true, false, false);
        tpl.getRange('A6:E8').setBorder(true, true, true, true, false, false);
        tpl.getRange('A12:B16').setBorder(true, true, true, true, false, false);
        tpl.getRange('A20:B24').setBorder(true, true, true, true, false, false);
        tpl.hideSheet();
        SpreadsheetApp.getUi().alert('TEMPLATE_INVOICE created (no merged cells) and hidden.');
    }
    catch (e) {
        console.error('setupInvoiceTemplate error:', e.message, e.stack);
        SpreadsheetApp.getUi().alert('Error creating template: ' + e.message);
    }
}
