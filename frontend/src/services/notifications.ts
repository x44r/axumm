// Notification Service for Email and SMS
// Using Brevo (formerly Sendinblue) for both email and SMS

const BREVO_API_KEY = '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';
const BREVO_API_URL = 'https://api.brevo.com/v3';

interface OrderDetails {
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  items: Array<{
    name: string;
    quantity: number;
    price: number;
  }>;
  total: number;
  paymentMethod: 'telebirr' | 'cbe' | 'bank';
}

// Send Order Confirmation Email to Customer
export async function sendOrderConfirmationEmail(orderDetails: OrderDetails) {
  const itemsList = orderDetails.items
    .map(item => `<li>${item.name} x${item.quantity} - ${item.price.toFixed(2)} ETB</li>`)
    .join('');

  const emailData = {
    sender: {
      name: 'Nesu Market',
      email: 'fesehamana@gmail.com'
    },
    to: [
      {
        email: orderDetails.customerEmail,
        name: orderDetails.customerName
      }
    ],
    subject: `Order Confirmation - ${orderDetails.orderNumber}`,
    htmlContent: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #7CB342 0%, #689F38 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
          .order-box { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
          .total { font-size: 24px; font-weight: bold; color: #7CB342; text-align: right; margin-top: 20px; }
          .footer { text-align: center; margin-top: 30px; color: #666; font-size: 14px; }
          ul { list-style: none; padding: 0; }
          li { padding: 10px 0; border-bottom: 1px solid #eee; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🛒 Order Confirmed!</h1>
            <p>Thank you for shopping with Nesu Market</p>
          </div>
          <div class="content">
            <h2>Hi ${orderDetails.customerName},</h2>
            <p>Your order has been received and is being processed. We'll notify you once it's ready for delivery.</p>
            
            <div class="order-box">
              <h3>Order Details</h3>
              <p><strong>Order Number:</strong> ${orderDetails.orderNumber}</p>
              <p><strong>Payment Method:</strong> ${orderDetails.paymentMethod.toUpperCase()}</p>
              
              <h4>Items:</h4>
              <ul>
                ${itemsList}
              </ul>
              
              <div class="total">Total: ${orderDetails.total.toFixed(2)} ETB</div>
            </div>
            
            <p><strong>What's Next?</strong></p>
            <ul>
              <li>✅ We're verifying your payment</li>
              <li>📦 Your order will be prepared</li>
              <li>🚚 Free delivery to your doorstep</li>
              <li>📞 We'll call you before delivery</li>
            </ul>
            
            <p>Need help? Contact us:</p>
            <p>📞 +251 911 123 456<br>
            📧 info@nesumarket.com</p>
          </div>
          <div class="footer">
            <p>© 2026 Nesu Market - Fresh Daily</p>
          </div>
        </div>
      </body>
      </html>
    `
  };

  try {
    const response = await fetch(`${BREVO_API_URL}/smtp/email`, {
      method: 'POST',
      headers: {
        'accept': 'application/json',
        'api-key': BREVO_API_KEY,
        'content-type': 'application/json'
      },
      body: JSON.stringify(emailData)
    });

    if (!response.ok) {
      throw new Error(`Email failed: ${response.statusText}`);
    }

    return { success: true, message: 'Email sent successfully' };
  } catch (error) {
    console.error('Email error:', error);
    return { success: false, error };
  }
}

// Send Order Notification Email to Admin
export async function sendAdminNotificationEmail(orderDetails: OrderDetails, screenshotUrl?: string) {
  const itemsList = orderDetails.items
    .map(item => `<li>${item.name} x${item.quantity} - ${item.price.toFixed(2)} ETB</li>`)
    .join('');

  const emailData = {
    sender: {
      name: 'Nesu Market System',
      email: 'fesehamana@gmail.com'
    },
    to: [
      {
        email: 'danieiyishqk@gmail.com',
        name: 'Nesu Market Admin'
      }
    ],
    subject: `🔔 New Order - ${orderDetails.orderNumber}`,
    htmlContent: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #FF9800 0%, #F57C00 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
          .order-box { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
          .customer-info { background: #fff3e0; padding: 15px; border-radius: 8px; margin: 15px 0; }
          .total { font-size: 24px; font-weight: bold; color: #FF9800; text-align: right; margin-top: 20px; }
          ul { list-style: none; padding: 0; }
          li { padding: 10px 0; border-bottom: 1px solid #eee; }
          .screenshot { max-width: 100%; border-radius: 8px; margin-top: 15px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🔔 New Order Received!</h1>
            <p>Action Required: Verify Payment</p>
          </div>
          <div class="content">
            <div class="customer-info">
              <h3>Customer Information</h3>
              <p><strong>Name:</strong> ${orderDetails.customerName}</p>
              <p><strong>Email:</strong> ${orderDetails.customerEmail}</p>
              <p><strong>Phone:</strong> ${orderDetails.customerPhone}</p>
            </div>
            
            <div class="order-box">
              <h3>Order Details</h3>
              <p><strong>Order Number:</strong> ${orderDetails.orderNumber}</p>
              <p><strong>Payment Method:</strong> ${orderDetails.paymentMethod.toUpperCase()}</p>
              <p><strong>Order Time:</strong> ${new Date().toLocaleString()}</p>
              
              <h4>Items:</h4>
              <ul>
                ${itemsList}
              </ul>
              
              <div class="total">Total: ${orderDetails.total.toFixed(2)} ETB</div>
            </div>
            
            ${screenshotUrl ? `
              <div class="order-box">
                <h3>Payment Screenshot</h3>
                <img src="${screenshotUrl}" alt="Payment proof" class="screenshot" />
              </div>
            ` : ''}
            
            <p><strong>Next Steps:</strong></p>
            <ul>
              <li>✅ Verify payment screenshot</li>
              <li>📦 Prepare order items</li>
              <li>📞 Call customer to confirm delivery</li>
              <li>🚚 Arrange delivery</li>
            </ul>
          </div>
        </div>
      </body>
      </html>
    `
  };

  try {
    const response = await fetch(`${BREVO_API_URL}/smtp/email`, {
      method: 'POST',
      headers: {
        'accept': 'application/json',
        'api-key': BREVO_API_KEY,
        'content-type': 'application/json'
      },
      body: JSON.stringify(emailData)
    });

    if (!response.ok) {
      throw new Error(`Admin email failed: ${response.statusText}`);
    }

    return { success: true, message: 'Admin notification sent' };
  } catch (error) {
    console.error('Admin email error:', error);
    return { success: false, error };
  }
}

// Send SMS Notification to Customer
export async function sendOrderConfirmationSMS(orderDetails: OrderDetails) {
  const message = `Nesu Market: Order ${orderDetails.orderNumber} confirmed! Total: ${orderDetails.total.toFixed(2)} ETB. We'll call you soon for delivery. Thank you!`;

  const smsData = {
    sender: 'NesuMarket',
    recipient: orderDetails.customerPhone,
    content: message,
    type: 'transactional'
  };

  try {
    const response = await fetch(`${BREVO_API_URL}/transactionalSMS/sms`, {
      method: 'POST',
      headers: {
        'accept': 'application/json',
        'api-key': BREVO_API_KEY,
        'content-type': 'application/json'
      },
      body: JSON.stringify(smsData)
    });

    if (!response.ok) {
      throw new Error(`SMS failed: ${response.statusText}`);
    }

    return { success: true, message: 'SMS sent successfully' };
  } catch (error) {
    console.error('SMS error:', error);
    return { success: false, error };
  }
}

// Send All Notifications (Email + SMS)
export async function sendOrderNotifications(orderDetails: OrderDetails, screenshotUrl?: string) {
  const results = {
    customerEmail: { success: false },
    adminEmail: { success: false },
    customerSMS: { success: false }
  };

  // Send customer email
  results.customerEmail = await sendOrderConfirmationEmail(orderDetails);
  
  // Send admin email
  results.adminEmail = await sendAdminNotificationEmail(orderDetails, screenshotUrl);
  
  // Send customer SMS
  results.customerSMS = await sendOrderConfirmationSMS(orderDetails);

  return results;
}
