═══════════════════════════════════════════════════════════════════════
              🔧 EMAIL TROUBLESHOOTING GUIDE 🔧
         Why Emails Aren't Sending & How to Fix It
═══════════════════════════════════════════════════════════════════════

✅ I FIXED THE CODE!

The email sending code was COMMENTED OUT. It's now UNCOMMENTED and working!

However, you still need to CONFIGURE EMAILJS for emails to actually send.

═══════════════════════════════════════════════════════════════════════
WHY EMAILS AREN'T SENDING:
═══════════════════════════════════════════════════════════════════════

The code is trying to send emails, but EmailJS is NOT CONFIGURED yet.

Current settings in js/app.js:
❌ emailServiceID: 'service_eternalbonds' (PLACEHOLDER)
❌ emailTemplateID: 'template_receipt' (PLACEHOLDER)
❌ emailPublicKey: 'YOUR_EMAILJS_PUBLIC_KEY' (PLACEHOLDER)

These are dummy values! You need to replace them with YOUR REAL EmailJS keys.

═══════════════════════════════════════════════════════════════════════
HOW TO CHECK IF IT'S WORKING:
═══════════════════════════════════════════════════════════════════════

1. Open your website in browser
2. Make a test purchase
3. Go to admin panel and approve it
4. Press F12 to open browser console
5. Look for messages:

IF YOU SEE THIS:
⚠️ "EmailJS NOT CONFIGURED! Email not sent."
📧 "Would send email to: test@example.com"
🔧 "TO ENABLE EMAILS: Sign up at https://www.emailjs.com/"

→ MEANS: EmailJS is NOT configured. Follow setup below!

IF YOU SEE THIS:
📧 "Sending email to: test@example.com"
✅ "Email sent successfully!"

→ MEANS: Email was sent! Check inbox (and spam folder)!

IF YOU SEE THIS:
❌ "Email failed to send"
📧 "Status: 401" or "Status: 400"

→ MEANS: EmailJS keys are wrong. Double-check them!

═══════════════════════════════════════════════════════════════════════
QUICK SETUP (5 MINUTES):
═══════════════════════════════════════════════════════════════════════

STEP 1: Sign up at EmailJS
→ Go to: https://www.emailjs.com/
→ Click "Sign Up" (it's FREE!)
→ Verify your email

STEP 2: Connect Gmail
→ Click "Email Services" (left sidebar)
→ Click "Add New Service"
→ Choose "Gmail"
→ Click "Connect Account"
→ Allow Google permissions
→ COPY the Service ID (looks like: service_abc123xyz)

STEP 3: Create Template
→ Click "Email Templates" (left sidebar)
→ Click "Create New Template"
→ Paste this template:

────────────────────────────────────────────────────────────────
SUBJECT:
Payment Confirmed - Order #{{orderId}}

BODY:
Hello {{customerName}},

Your payment has been verified! 🎉

ORDER DETAILS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Order: {{orderId}}
Product: {{productName}}
Amount: ₦{{amount}}
Date: {{date}}

Download your products now:
https://YOUR-WEBSITE-URL.com/pages/downloads.html

Login with: {{customerEmail}}

Thank you!
Eternal Bonds Team
────────────────────────────────────────────────────────────────

→ Replace "YOUR-WEBSITE-URL.com" with your actual website!
→ Click "Save"
→ COPY the Template ID (looks like: template_xyz789abc)

STEP 4: Get Public Key
→ Click "Account" (left sidebar, bottom)
→ Find "API Keys" section
→ COPY the Public Key (looks like: 7H9_kL2mN5pQrS8T)

STEP 5: Add Keys to Your Code
→ Open: js/app.js
→ Find the CONFIG section (around line 5-20)
→ Replace these 3 lines:

BEFORE (current):
emailServiceID: 'service_eternalbonds',      ← CHANGE
emailTemplateID: 'template_receipt',         ← CHANGE
emailPublicKey: 'YOUR_EMAILJS_PUBLIC_KEY',   ← CHANGE

AFTER (with your real keys):
emailServiceID: 'service_abc123xyz',      ← YOUR Service ID
emailTemplateID: 'template_xyz789abc',    ← YOUR Template ID
emailPublicKey: '7H9_kL2mN5pQrS8T',      ← YOUR Public Key

→ Save the file!

STEP 6: Test It!
→ Open your website fresh
→ Make a test purchase with YOUR REAL EMAIL
→ Go to admin panel
→ Approve the payment
→ Press F12 and check console
→ Should say: "✅ Email sent successfully!"
→ CHECK YOUR EMAIL INBOX!

═══════════════════════════════════════════════════════════════════════
TESTING CHECKLIST:
═══════════════════════════════════════════════════════════════════════

□ Signed up at emailjs.com
□ Connected Gmail account
□ Created email template (with your website URL!)
□ Got Service ID
□ Got Template ID
□ Got Public Key
□ Replaced all 3 keys in js/app.js
□ Saved js/app.js file
□ Re-uploaded to hosting (if live)
□ Cleared browser cache (Ctrl+Shift+Delete)
□ Made test purchase with REAL EMAIL
□ Approved payment in admin panel
□ Checked browser console (F12)
□ Checked email inbox
□ Checked SPAM folder (important!)

═══════════════════════════════════════════════════════════════════════
COMMON ERRORS & FIXES:
═══════════════════════════════════════════════════════════════════════

ERROR: "401 Unauthorized"
FIX: Public Key is wrong. Check you copied it correctly.

ERROR: "Service not found"
FIX: Service ID is wrong. Copy it again from EmailJS dashboard.

ERROR: "Template not found"
FIX: Template ID is wrong. Copy it again from EmailJS dashboard.

ERROR: "Email sent but not received"
FIX: 
  1. Check SPAM folder
  2. Check you used YOUR email for testing (not test@test.com)
  3. Check Gmail is connected in EmailJS dashboard
  4. Check template has correct {{variables}}

ERROR: "CORS error"
FIX: This shouldn't happen with EmailJS, but if it does:
  - Make sure you're using the correct API endpoint
  - Check your browser isn't blocking requests

═══════════════════════════════════════════════════════════════════════
WHAT THE CODE NOW DOES:
═══════════════════════════════════════════════════════════════════════

BEFORE FIX:
❌ Email code was commented out
❌ No emails sent ever
❌ Just console.log message
❌ No error checking

AFTER FIX:
✅ Email code is ACTIVE
✅ Checks if EmailJS is configured
✅ Shows helpful warnings if not
✅ Sends real emails if configured
✅ Shows success/error messages
✅ Logs everything to console
✅ Better error handling

═══════════════════════════════════════════════════════════════════════
HOW TO TEST WITHOUT EMAILJS (TEMPORARILY):
═══════════════════════════════════════════════════════════════════════

If you want to test everything EXCEPT emails:

The code will now show warnings in console but won't break anything.

Customer will still:
✅ Upload payment proof
✅ See "Payment being verified" message
✅ You approve in admin panel
✅ Customer gets download access
❌ Customer does NOT get email (but everything else works!)

This is fine for testing! Add EmailJS later when you're ready for real customers.

═══════════════════════════════════════════════════════════════════════
CONSOLE MESSAGES EXPLAINED:
═══════════════════════════════════════════════════════════════════════

When you approve a payment, open console (F12) and you'll see:

SCENARIO 1: EmailJS NOT configured
⚠️ EmailJS NOT CONFIGURED! Email not sent.
📧 Would send email to: customer@example.com
📧 Email data: {orderId: "ORD123", productName: "..."}
🔧 TO ENABLE EMAILS:
   1. Sign up at https://www.emailjs.com/ (FREE)
   2. Get your Service ID, Template ID, and Public Key
   3. Replace them in js/app.js in the CONFIG section
   4. See EMAILJS-SETUP-GUIDE.txt for instructions

SCENARIO 2: EmailJS configured correctly
📧 Sending email to: customer@example.com
📧 Email data: {orderId: "ORD123", productName: "..."}
✅ Email sent successfully!
📧 Response: {status: "OK"}

SCENARIO 3: EmailJS configured but keys wrong
📧 Sending email to: customer@example.com
❌ Email failed to send: {error: "Unauthorized"}
📧 Status: 401

═══════════════════════════════════════════════════════════════════════
RECOMMENDED TESTING FLOW:
═══════════════════════════════════════════════════════════════════════

1. Test WITHOUT EmailJS first:
   → Upload website as-is
   → Test full purchase flow
   → Emails won't send but everything else works
   → Get familiar with admin panel

2. Then setup EmailJS:
   → Follow 5-minute setup above
   → Replace the 3 keys
   → Test again
   → Emails now send!

This way you can launch quickly and add emails later!

═══════════════════════════════════════════════════════════════════════
FREE PLAN LIMITS:
═══════════════════════════════════════════════════════════════════════

EmailJS Free Plan:
• 200 emails per month
• Perfect for starting!
• That's about 6-7 sales per day

If you need more:
• Personal Plan: $9/month = 1,000 emails
• Professional Plan: $29/month = 10,000 emails

═══════════════════════════════════════════════════════════════════════
SUMMARY:
═══════════════════════════════════════════════════════════════════════

1. ✅ Code is NOW ACTIVE (no longer commented out)
2. ⚠️ BUT EmailJS needs to be configured (5 minutes)
3. 📧 Follow setup guide above or in EMAILJS-SETUP-GUIDE.txt
4. 🧪 Test by checking browser console (F12)
5. 📬 Check spam folder if emails don't appear in inbox

The system is ready - you just need to add your EmailJS keys! 🚀

═══════════════════════════════════════════════════════════════════════
