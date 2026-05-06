═══════════════════════════════════════════════════════════════════════
          EMAILJS SETUP GUIDE - AUTO RECEIPTS
        Complete Step-by-Step Tutorial (5 Minutes!)
═══════════════════════════════════════════════════════════════════════

🎯 GOAL: Send automatic email receipts to customers when you approve payments

═══════════════════════════════════════════════════════════════════════
STEP 1: CREATE EMAILJS ACCOUNT (Free!)
═══════════════════════════════════════════════════════════════════════

1. Go to: https://www.emailjs.com/

2. Click "Sign Up" button (top right)

3. Fill in:
   - Your Email: your-email@gmail.com
   - Password: (create one)
   - Click "Sign Up"

4. Check your email inbox
   - Open verification email from EmailJS
   - Click "Verify Email" button

5. You're in! You'll see the EmailJS dashboard

═══════════════════════════════════════════════════════════════════════
STEP 2: CONNECT YOUR EMAIL SERVICE
═══════════════════════════════════════════════════════════════════════

YOU'LL SEND EMAILS FROM YOUR GMAIL (or other email)

1. In EmailJS dashboard, click "Email Services" (left sidebar)

2. Click "Add New Service" button

3. Choose your email provider:
   ┌─────────────────────────────────────┐
   │  [Gmail]  ← RECOMMENDED (easiest!)  │
   │  [Outlook]                          │
   │  [Yahoo]                            │
   │  [Other options...]                 │
   └─────────────────────────────────────┘

4. IF YOU CHOOSE GMAIL:
   
   a) Click "Connect Account" button
   
   b) Google login popup appears
      - Choose your Gmail account
      - Click "Allow" to let EmailJS send emails
   
   c) Service connected! You'll see:
      Service ID: service_xxxxxxxx  ← COPY THIS!
   
   d) Click "Create Service"

5. SAVE YOUR SERVICE ID:
   Example: service_8a9b2c3d
   
   Write it down or copy to notepad:
   Service ID: ___________________

═══════════════════════════════════════════════════════════════════════
STEP 3: CREATE EMAIL TEMPLATE
═══════════════════════════════════════════════════════════════════════

THIS IS THE RECEIPT EMAIL YOUR CUSTOMERS RECEIVE

1. Click "Email Templates" (left sidebar)

2. Click "Create New Template" button

3. You'll see the template editor with:
   - Subject line
   - Email body
   - Variables (like {{orderId}}, {{productName}})

4. DELETE everything and paste this template:

────────────────────────────────────────────────────────────────────
SUBJECT LINE:
Payment Confirmed - Order #{{orderId}} - {{productName}}

EMAIL BODY:
Hello {{customerName}},

Great news! Your payment has been verified and approved! 🎉

ORDER DETAILS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Order Number: {{orderId}}
Product: {{productName}}
Amount Paid: ₦{{amount}}
Date: {{date}}

YOUR DOWNLOADS ARE READY!
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Access your products anytime from your dashboard:
https://YOUR-WEBSITE-URL.com/pages/downloads.html

Login with: {{customerEmail}}

WHAT'S INCLUDED:
✅ Instant access to all purchased files
✅ Lifetime downloads (download anytime!)
✅ Regular updates and support

Need help? Just reply to this email!

Thank you for your purchase! ❤️

Best regards,
Eternal Bonds Toolkit Team

──────────────────────────────────────────
© 2026 Eternal Bonds - All Rights Reserved
────────────────────────────────────────────────────────────────────

5. IMPORTANT: Replace "YOUR-WEBSITE-URL.com" with your actual website!
   
   Example: https://yourname.github.io/eternal-bonds

6. Click "Save" button

7. YOU'LL SEE:
   Template ID: template_xxxxxxxx  ← COPY THIS!
   
   Example: template_9x8y7z6w

8. SAVE YOUR TEMPLATE ID:
   Template ID: ___________________

═══════════════════════════════════════════════════════════════════════
STEP 4: GET YOUR PUBLIC KEY
═══════════════════════════════════════════════════════════════════════

1. Click "Account" (left sidebar, bottom)

2. Look for "API Keys" section

3. You'll see:
   Public Key: xxxxxxxxxxxxxxxxxxx  ← COPY THIS!
   
   Example: 7H9_kL2mN5pQrS8T

4. SAVE YOUR PUBLIC KEY:
   Public Key: ___________________

═══════════════════════════════════════════════════════════════════════
STEP 5: ADD KEYS TO YOUR WEBSITE CODE
═══════════════════════════════════════════════════════════════════════

NOW LET'S PUT THESE 3 KEYS INTO YOUR WEBSITE!

1. Open your "eternal-bonds-app" folder

2. Go to "js" folder

3. Open "app.js" file (with Notepad or any text editor)

4. At the TOP of the file (around line 5-10), you'll see:

   const CONFIG = {
       emailAPI: 'https://api.emailjs.com/api/v1.0/email/send',
       emailServiceID: 'service_eternalbonds',      ← CHANGE THIS!
       emailTemplateID: 'template_receipt',         ← CHANGE THIS!
       emailPublicKey: 'YOUR_EMAILJS_PUBLIC_KEY',   ← CHANGE THIS!
       ...
   };

5. REPLACE with your actual keys:

   const CONFIG = {
       emailAPI: 'https://api.emailjs.com/api/v1.0/email/send',
       emailServiceID: 'service_8a9b2c3d',      ← YOUR Service ID
       emailTemplateID: 'template_9x8y7z6w',    ← YOUR Template ID
       emailPublicKey: '7H9_kL2mN5pQrS8T',      ← YOUR Public Key
       ...
   };

6. SAVE the file (Ctrl+S or File > Save)

═══════════════════════════════════════════════════════════════════════
STEP 6: ENABLE EMAIL SENDING IN CODE
═══════════════════════════════════════════════════════════════════════

CURRENTLY EMAILS ARE DISABLED (for testing)

1. Still in "js/app.js" file

2. Scroll down to around line 150-170

3. Look for the "sendEmail" function

4. You'll see this code that's COMMENTED OUT:

   async sendEmail(to, subject, data) {
       const emailData = {
           service_id: CONFIG.emailServiceID,
           template_id: CONFIG.emailTemplateID,
           user_id: CONFIG.emailPublicKey,
           template_params: {
               to_email: to,
               subject: subject,
               ...data
           }
       };

       console.log('Email would be sent to:', to, 'with data:', data);
       // UNCOMMENT THE LINES BELOW TO ENABLE REAL EMAILS:
       /*
       const response = await fetch(CONFIG.emailAPI, {
           method: 'POST',
           headers: {
               'Content-Type': 'application/json',
           },
           body: JSON.stringify(emailData)
       });
       return await response.json();
       */
       return true;
   }

5. REMOVE the /* and */ to uncomment the fetch code:

   async sendEmail(to, subject, data) {
       const emailData = {
           service_id: CONFIG.emailServiceID,
           template_id: CONFIG.emailTemplateID,
           user_id: CONFIG.emailPublicKey,
           template_params: {
               to_email: to,
               subject: subject,
               ...data
           }
       };

       const response = await fetch(CONFIG.emailAPI, {
           method: 'POST',
           headers: {
               'Content-Type': 'application/json',
           },
           body: JSON.stringify(emailData)
       });
       return await response.json();
   }

6. SAVE the file again!

═══════════════════════════════════════════════════════════════════════
STEP 7: TEST IT! (IMPORTANT!)
═══════════════════════════════════════════════════════════════════════

LET'S MAKE SURE EMAILS WORK!

1. Open "index.html" from your eternal-bonds-app folder

2. Sign up with YOUR REAL EMAIL (so you can get the test receipt!)
   Email: your-actual-email@gmail.com
   Password: test123
   Name: Test User

3. Login with that email

4. Buy any product (use test payment screenshot)

5. Upload payment proof

6. Go to admin panel (pages/admin.html)

7. Approve the payment

8. CHECK YOUR EMAIL INBOX!
   - Look for email from your connected Gmail
   - Subject: "Payment Confirmed - Order #..."
   - Should have all order details

9. Did you get it? 
   ✅ YES - Perfect! Emails are working!
   ❌ NO - See troubleshooting below

═══════════════════════════════════════════════════════════════════════
TROUBLESHOOTING:
═══════════════════════════════════════════════════════════════════════

PROBLEM: "No email received"

CHECK 1: Keys are correct?
  - Go to EmailJS dashboard
  - Verify Service ID, Template ID, Public Key
  - Make sure you copied them exactly

CHECK 2: Email service connected?
  - EmailJS dashboard > Email Services
  - Should show "Connected" status
  - If not, reconnect your Gmail

CHECK 3: Check spam folder!
  - Sometimes first email goes to spam
  - Mark it as "Not Spam"

CHECK 4: Browser console errors?
  - Press F12 in browser
  - Click "Console" tab
  - Look for red error messages
  - Send me the error if you see one

CHECK 5: Code uncommented?
  - Make sure you removed /* and */ around fetch code
  - Save the file after editing

═══════════════════════════════════════════════════════════════════════
WHEN EMAILS WILL BE SENT:
═══════════════════════════════════════════════════════════════════════

Customers receive email when:
✅ You approve their payment in admin panel
✅ Instantly sent (within seconds)
✅ Contains order details and download link

Customers DO NOT receive email when:
❌ They just upload payment proof (still pending)
❌ You reject their payment
❌ Before you verify in admin panel

═══════════════════════════════════════════════════════════════════════
EMAILJS FREE PLAN LIMITS:
═══════════════════════════════════════════════════════════════════════

Free plan includes:
✅ 200 emails per month
✅ Good for starting out!
✅ That's about 6-7 sales per day

Need more? Upgrade later:
- Personal Plan: $9/month = 1,000 emails
- Professional Plan: $29/month = 10,000 emails

═══════════════════════════════════════════════════════════════════════
QUICK SUMMARY - WHAT YOU DID:
═══════════════════════════════════════════════════════════════════════

1. ✅ Created EmailJS account (free)
2. ✅ Connected your Gmail to send emails
3. ✅ Created receipt template
4. ✅ Got 3 keys (Service ID, Template ID, Public Key)
5. ✅ Added keys to js/app.js
6. ✅ Enabled email sending (uncommented code)
7. ✅ Tested and it works!

═══════════════════════════════════════════════════════════════════════
NOW WHEN YOU APPROVE PAYMENTS:
═══════════════════════════════════════════════════════════════════════

1. Customer uploads payment proof
2. You check your bank account
3. You click "Approve Payment" in admin panel
4. 🎉 EMAIL AUTOMATICALLY SENT!
5. Customer gets:
   - Order confirmation
   - Product details
   - Download link
   - All in their inbox within seconds!

═══════════════════════════════════════════════════════════════════════
PROFESSIONAL TOUCH:
═══════════════════════════════════════════════════════════════════════

Want to customize the email template more?
- Go to EmailJS dashboard
- Click "Email Templates"
- Edit your template
- Add your logo
- Change colors
- Personalize message

═══════════════════════════════════════════════════════════════════════

🎉 CONGRATULATIONS!

Your e-commerce system is now 100% COMPLETE with:
✅ User signup/login
✅ Bank transfer payments
✅ Payment proof upload
✅ Admin verification panel
✅ Automatic product delivery
✅ AUTOMATIC EMAIL RECEIPTS ← YOU JUST ADDED THIS!

You're ready to sell! 💰

═══════════════════════════════════════════════════════════════════════
