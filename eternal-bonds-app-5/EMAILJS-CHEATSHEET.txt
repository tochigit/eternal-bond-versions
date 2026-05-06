╔═══════════════════════════════════════════════════════════════════════╗
║                 EMAILJS QUICK REFERENCE CARD                          ║
║                    (Keep This Handy!)                                 ║
╚═══════════════════════════════════════════════════════════════════════╝

┌───────────────────────────────────────────────────────────────────────┐
│ STEP 1: GET YOUR 3 KEYS FROM EMAILJS.COM                             │
└───────────────────────────────────────────────────────────────────────┘

   1. Go to: https://www.emailjs.com/
   2. Sign up (free)
   3. Connect Gmail (or other email)
   4. Create email template
   5. Collect these 3 keys:

   ┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
   ┃ 📋 MY EMAILJS KEYS (Write them here!)                          ┃
   ┣━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┫
   ┃                                                                 ┃
   ┃ Service ID:   service_________________                         ┃
   ┃                                                                 ┃
   ┃ Template ID:  template_________________                        ┃
   ┃                                                                 ┃
   ┃ Public Key:   _________________________                        ┃
   ┃                                                                 ┃
   ┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛

┌───────────────────────────────────────────────────────────────────────┐
│ STEP 2: ADD KEYS TO YOUR CODE                                        │
└───────────────────────────────────────────────────────────────────────┘

   FILE TO EDIT: js/app.js
   
   FIND THIS (near top of file):
   
   ┌─────────────────────────────────────────────────────────────┐
   │ const CONFIG = {                                            │
   │     emailServiceID: 'service_eternalbonds',    ← Change!   │
   │     emailTemplateID: 'template_receipt',       ← Change!   │
   │     emailPublicKey: 'YOUR_EMAILJS_PUBLIC_KEY', ← Change!   │
   │ };                                                          │
   └─────────────────────────────────────────────────────────────┘
   
   CHANGE TO YOUR KEYS:
   
   ┌─────────────────────────────────────────────────────────────┐
   │ const CONFIG = {                                            │
   │     emailServiceID: 'service_8a9b2c3d',     ← Your key!    │
   │     emailTemplateID: 'template_9x8y7z6w',   ← Your key!    │
   │     emailPublicKey: '7H9_kL2mN5pQrS8T',     ← Your key!    │
   │ };                                                          │
   └─────────────────────────────────────────────────────────────┘

┌───────────────────────────────────────────────────────────────────────┐
│ STEP 3: ENABLE EMAIL SENDING                                         │
└───────────────────────────────────────────────────────────────────────┘

   STILL IN FILE: js/app.js
   
   SCROLL DOWN TO "sendEmail" FUNCTION
   
   FIND THESE COMMENTED LINES:
   
   ┌─────────────────────────────────────────────────────────────┐
   │ // UNCOMMENT THE LINES BELOW TO ENABLE REAL EMAILS:        │
   │ /*                                                          │
   │ const response = await fetch(CONFIG.emailAPI, {            │
   │     method: 'POST',                                        │
   │     headers: {'Content-Type': 'application/json'},         │
   │     body: JSON.stringify(emailData)                        │
   │ });                                                         │
   │ return await response.json();                              │
   │ */                                                          │
   └─────────────────────────────────────────────────────────────┘
   
   REMOVE THE /* AND */ TO ENABLE:
   
   ┌─────────────────────────────────────────────────────────────┐
   │ // Emails are now enabled!                                 │
   │ const response = await fetch(CONFIG.emailAPI, {            │
   │     method: 'POST',                                        │
   │     headers: {'Content-Type': 'application/json'},         │
   │     body: JSON.stringify(emailData)                        │
   │ });                                                         │
   │ return await response.json();                              │
   └─────────────────────────────────────────────────────────────┘

   SAVE THE FILE!

╔═══════════════════════════════════════════════════════════════════════╗
║                    TESTING CHECKLIST                                  ║
╚═══════════════════════════════════════════════════════════════════════╝

   □ 1. EmailJS account created
   □ 2. Gmail connected to EmailJS
   □ 3. Email template created
   □ 4. Got all 3 keys (Service, Template, Public)
   □ 5. Added keys to js/app.js
   □ 6. Uncommented fetch code in sendEmail function
   □ 7. Saved js/app.js file
   □ 8. Made test purchase with MY real email
   □ 9. Approved payment in admin panel
   □ 10. Received email in inbox!

╔═══════════════════════════════════════════════════════════════════════╗
║                    TROUBLESHOOTING                                    ║
╚═══════════════════════════════════════════════════════════════════════╝

   ❌ NO EMAIL RECEIVED?
   
   ✓ Check spam folder
   ✓ Verify keys are correct (no typos!)
   ✓ Make sure fetch code is uncommented
   ✓ Check browser console (F12) for errors
   ✓ Verify Gmail is connected in EmailJS dashboard
   ✓ Use YOUR real email when testing (not test@test.com)

   ❌ ERROR IN CONSOLE?
   
   "401 Unauthorized" → Public key is wrong
   "Service not found" → Service ID is wrong
   "Template not found" → Template ID is wrong

╔═══════════════════════════════════════════════════════════════════════╗
║                    EMAIL TEMPLATE EXAMPLE                             ║
╚═══════════════════════════════════════════════════════════════════════╝

   SUBJECT: Payment Confirmed - Order #{{orderId}}
   
   BODY:
   ───────────────────────────────────────────────────────
   Hello {{customerName}}!
   
   Your payment has been verified! 🎉
   
   ORDER: {{orderId}}
   PRODUCT: {{productName}}
   AMOUNT: ₦{{amount}}
   DATE: {{date}}
   
   Download here: https://your-site.com/pages/downloads.html
   
   Login with: {{customerEmail}}
   
   Thank you!
   ───────────────────────────────────────────────────────

   Variables available:
   {{orderId}} = Order number
   {{productName}} = What they bought
   {{amount}} = Price in Naira
   {{date}} = Purchase date
   {{customerName}} = Customer's full name
   {{customerEmail}} = Customer's email

╔═══════════════════════════════════════════════════════════════════════╗
║                    WHEN EMAILS ARE SENT                               ║
╚═══════════════════════════════════════════════════════════════════════╝

   ✅ SENT when you click "Approve Payment" in admin panel
   ✅ SENT instantly (within 5 seconds)
   ✅ SENT to customer's email address
   
   ❌ NOT SENT when customer uploads payment proof
   ❌ NOT SENT when payment is pending
   ❌ NOT SENT when you reject payment

╔═══════════════════════════════════════════════════════════════════════╗
║                    FREE PLAN LIMITS                                   ║
╚═══════════════════════════════════════════════════════════════════════╝

   EmailJS Free Plan:
   • 200 emails per month
   • Perfect for starting out!
   • Approximately 6-7 sales per day
   
   Need more? Upgrade anytime in EmailJS dashboard.

╔═══════════════════════════════════════════════════════════════════════╗
║                    QUICK LINKS                                        ║
╚═══════════════════════════════════════════════════════════════════════╝

   EmailJS Dashboard: https://dashboard.emailjs.com/
   
   Your Admin Panel: https://your-site.com/pages/admin.html
   
   Full Setup Guide: See EMAILJS-SETUP-GUIDE.txt

═══════════════════════════════════════════════════════════════════════

              🎉 YOU'VE GOT AUTOMATIC RECEIPTS! 🎉

═══════════════════════════════════════════════════════════════════════
