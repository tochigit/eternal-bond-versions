// ETERNAL BONDS TOOLKIT - MAIN JAVASCRIPT
// Complete Automation System

// Configuration
const CONFIG = {
    // ═══════════════════════════════════════════════════════════════
    // 📧 EMAILJS CONFIGURATION - TO ENABLE AUTO RECEIPTS:
    // ═══════════════════════════════════════════════════════════════
    // 1. Sign up at https://www.emailjs.com/ (FREE!)
    // 2. Connect your Gmail (or other email)
    // 3. Create email template
    // 4. Get your 3 keys and replace below:
    //    - emailServiceID: From "Email Services" page
    //    - emailTemplateID: From "Email Templates" page  
    //    - emailPublicKey: From "Account" page
    // 5. Then scroll down to sendEmail() function and uncomment it
    // 
    // See EMAILJS-SETUP-GUIDE.txt for step-by-step instructions!
    // ═══════════════════════════════════════════════════════════════
    emailAPI: 'https://api.emailjs.com/api/v1.0/email/send',
    emailServiceID: 'service_rpzr9dd',      // ← REPLACE with your Service ID
    emailTemplateID: 'template_ynf2qq5',         // ← REPLACE with your Template ID
    emailPublicKey: 'BpA-ogxMDBlwZqHNW',   // ← REPLACE with your Public Key
    adminEmail: 'enternalbond42@gmail.com',
    bankDetails: {
        primary: {
            bank: 'PalmPay',
            accountNumber: '9166177847',
            accountName: 'Tochukwu David Okereafor'
        },
        secondary: {
            bank: 'UBA (United Bank of Africa)',
            accountNumber: '2356575683',
            accountName: 'Tochukwu David Okereafor'
        }
    }
};

// Products Database
const PRODUCTS = {
    'full-bundle': {
        id: 'full-bundle',
        name: 'Complete Toolkit Bundle',
        price: 9.99,
        priceNGN: 15000,
        description: 'All 4 components included',
        files: ['prompts.pdf', 'tracker.pdf', 'ideas.pdf', 'starter-pack.pdf', 'full-bundle.zip']
    },
    'prompts': {
        id: 'prompts',
        name: 'Friendship Prompt Journal',
        price: 4.99,
        priceNGN: 7500,
        description: '10-15 pages of thoughtful prompts',
        files: ['prompts.pdf']
    },
    'tracker': {
        id: 'tracker',
        name: 'LDR Friendship Tracker',
        price: 4.99,
        priceNGN: 7500,
        description: 'Organized grids and calendars',
        files: ['tracker.pdf']
    },
    'ideas': {
        id: 'ideas',
        name: 'Virtual Hangout Ideas Pack',
        price: 4.99,
        priceNGN: 7500,
        description: '20-30 curated online activities',
        files: ['ideas.pdf']
    }
};

// AUTHENTICATION SYSTEM
class AuthSystem {
    constructor() {
        this.currentUser = null;
        this.init();
    }

    init() {
        const userData = localStorage.getItem('currentUser');
        if (userData) {
            this.currentUser = JSON.parse(userData);
        }
    }

    signup(email, password, fullName) {
        const users = JSON.parse(localStorage.getItem('users') || '{}');
        
        if (users[email]) {
            throw new Error('User already exists. Please login.');
        }

        const userId = 'user_' + Date.now();
        users[email] = {
            id: userId,
            email: email,
            password: this.hashPassword(password),
            fullName: fullName,
            createdAt: new Date().toISOString(),
            purchases: [],
            paymentProofs: []
        };

        localStorage.setItem('users', JSON.stringify(users));
        return users[email];
    }

    login(email, password) {
        const users = JSON.parse(localStorage.getItem('users') || '{}');
        const user = users[email];

        if (!user) {
            throw new Error('User not found. Please sign up.');
        }

        if (user.password !== this.hashPassword(password)) {
            throw new Error('Incorrect password.');
        }

        this.currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
        return user;
    }

    logout() {
        this.currentUser = null;
        localStorage.removeItem('currentUser');
        window.location.href = '../index.html';
    }

    getCurrentUser() {
        return this.currentUser;
    }

    isLoggedIn() {
        return this.currentUser !== null;
    }

    hashPassword(password) {
        let hash = 0;
        for (let i = 0; i < password.length; i++) {
            const char = password.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash;
        }
        return hash.toString();
    }

    updateUser(updates) {
        const users = JSON.parse(localStorage.getItem('users') || '{}');
        users[this.currentUser.email] = { ...users[this.currentUser.email], ...updates };
        localStorage.setItem('users', JSON.stringify(users));
        this.currentUser = users[this.currentUser.email];
        localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
    }
}

// PAYMENT PROCESSING SYSTEM
class PaymentSystem {
    constructor() {
        this.orders = JSON.parse(localStorage.getItem('orders') || '{}');
    }

    createOrder(productId, userEmail) {
        const product = PRODUCTS[productId];
        if (!product) {
            throw new Error('Product not found');
        }

        const orderId = 'ORD' + Date.now();
        const order = {
            id: orderId,
            productId: productId,
            productName: product.name,
            amount: product.priceNGN,
            userEmail: userEmail,
            status: 'pending',
            createdAt: new Date().toISOString(),
            paymentProof: null,
            verifiedAt: null
        };

        this.orders[orderId] = order;
        this.saveOrders();
        return order;
    }

    uploadPaymentProof(orderId, proofData) {
        const order = this.orders[orderId];
        if (!order) {
            throw new Error('Order not found');
        }

        order.paymentProof = proofData;
        order.status = 'verifying';
        order.proofUploadedAt = new Date().toISOString();
        this.saveOrders();
        this.notifyAdmin(order);
        return order;
    }

    verifyPayment(orderId, approved = true) {
        const order = this.orders[orderId];
        if (!order) {
            throw new Error('Order not found');
        }

        order.status = approved ? 'completed' : 'rejected';
        order.verifiedAt = new Date().toISOString();

        if (approved) {
            const users = JSON.parse(localStorage.getItem('users') || '{}');
            const user = users[order.userEmail];
            if (user) {
                user.purchases = user.purchases || [];
                user.purchases.push({
                    orderId: orderId,
                    productId: order.productId,
                    productName: order.productName,
                    purchasedAt: new Date().toISOString()
                });
                localStorage.setItem('users', JSON.stringify(users));
            }
            this.sendReceipt(order);
        }

        this.saveOrders();
        return order;
    }

    saveOrders() {
        localStorage.setItem('orders', JSON.stringify(this.orders));
    }

    getOrder(orderId) {
        return this.orders[orderId];
    }

    getUserOrders(userEmail) {
        return Object.values(this.orders).filter(order => order.userEmail === userEmail);
    }

    getPendingOrders() {
        return Object.values(this.orders).filter(order => order.status === 'verifying');
    }

    notifyAdmin(order) {
        console.log('Admin notified of new payment proof for order:', order.id);
    }

    async sendReceipt(order) {
        const user = auth.getCurrentUser();
        if (!user) return;

        const receiptData = {
            orderId: order.id,
            productName: order.productName,
            amount: order.amount,
            date: new Date().toLocaleDateString(),
            customerName: user.fullName,
            customerEmail: user.email
        };

        try {
            await this.sendEmail(user.email, 'Payment Confirmed - Download Your Product', receiptData);
            console.log('Receipt sent to:', user.email);
        } catch (error) {
            console.error('Error sending receipt:', error);
        }
    }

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

        // Check if EmailJS is configured
        if (CONFIG.emailPublicKey === 'YOUR_EMAILJS_PUBLIC_KEY' || 
            CONFIG.emailServiceID === 'service_eternalbonds' ||
            CONFIG.emailTemplateID === 'template_receipt') {
            
            console.warn('⚠️ EmailJS NOT CONFIGURED! Email not sent.');
            console.warn('📧 Would send email to:', to);
            console.warn('📧 Email data:', data);
            console.warn('');
            console.warn('🔧 TO ENABLE EMAILS:');
            console.warn('1. Sign up at https://www.emailjs.com/ (FREE)');
            console.warn('2. Get your Service ID, Template ID, and Public Key');
            console.warn('3. Replace them in js/app.js in the CONFIG section');
            console.warn('4. See EMAILJS-SETUP-GUIDE.txt for step-by-step instructions');
            console.warn('');
            
            // Show alert to user
            if (typeof showAlert === 'function') {
                showAlert('EmailJS not configured. Check console (F12) for setup instructions.', 'warning');
            }
            
            return { success: false, error: 'EmailJS not configured' };
        }

        // EmailJS is configured - send the email
        console.log('📧 Sending email to:', to);
        console.log('📧 Email data:', data);
        
        try {
            const response = await fetch(CONFIG.emailAPI, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(emailData)
            });
            
            const result = await response.json();
            
            if (response.ok) {
                console.log('✅ Email sent successfully!');
                console.log('📧 Response:', result);
                return { success: true, result };
            } else {
                console.error('❌ Email failed to send:', result);
                console.error('📧 Status:', response.status);
                return { success: false, error: result };
            }
            
        } catch (error) {
            console.error('❌ Email error:', error);
            console.error('📧 Error details:', error.message);
            return { success: false, error: error.message };
        }
    }
}

// DOWNLOAD SYSTEM
class DownloadSystem {
    canDownload(productId, userEmail) {
        const users = JSON.parse(localStorage.getItem('users') || '{}');
        const user = users[userEmail];

        if (!user || !user.purchases) {
            return false;
        }

        return user.purchases.some(purchase => purchase.productId === productId);
    }

    getDownloadUrl(fileName) {
        return `../downloads/${fileName}`;
    }

    downloadFile(fileName) {
        const url = this.getDownloadUrl(fileName);
        const link = document.createElement('a');
        link.href = url;
        link.download = fileName;
        link.click();
    }
}

// UI HELPERS
function showAlert(message, type = 'success') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} show`;
    alertDiv.innerHTML = `<i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i> ${message}`;
    
    const container = document.querySelector('.container') || document.body;
    container.insertBefore(alertDiv, container.firstChild);

    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
}

function formatCurrency(amount) {
    return new Intl.NumberFormat('en-NG', {
        style: 'currency',
        currency: 'NGN'
    }).format(amount);
}

function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// INITIALIZE GLOBAL INSTANCES
const auth = new AuthSystem();
const payment = new PaymentSystem();
const downloads = new DownloadSystem();

// PAGE PROTECTION
function requireAuth() {
    if (!auth.isLoggedIn()) {
        window.location.href = 'login.html';
        return false;
    }
    return true;
}

function requireGuest() {
    if (auth.isLoggedIn()) {
        window.location.href = 'dashboard.html';
        return false;
    }
    return true;
}

// NAVBAR SCROLL EFFECT
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    if (navbar) {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
});

// SMOOTH SCROLLING
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// ADMIN FUNCTIONS
function isAdmin() {
    const user = auth.getCurrentUser();
    return user && user.email === 'admin@eternalbonds.com';
}
