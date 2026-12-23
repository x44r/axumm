export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

// Simple mailto fallback - most reliable method
export const sendEmailViaMailto = (formData: ContactFormData): void => {
  const subject = encodeURIComponent(`Contact Form: Message from ${formData.name}`);
  const body = encodeURIComponent(
    `Name: ${formData.name}\n` +
    `Email: ${formData.email}\n` +
    `Phone: ${formData.phone || 'Not provided'}\n\n` +
    `Message:\n${formData.message}`
  );
  
  const mailtoUrl = `mailto:danieiyishqk@gmail.com?subject=${subject}&body=${body}`;
  window.open(mailtoUrl, '_blank');
};

export const sendEmailViaBrevo = async (formData: ContactFormData): Promise<boolean> => {
  try {
    const response = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'api-key': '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'
      },
      body: JSON.stringify({
        sender: { name: formData.name, email: formData.email },
        to: [{ email: 'danieiyishqk@gmail.com', name: 'Nesu Market' }],
        subject: `Contact Form: Message from ${formData.name}`,
        htmlContent: `
          <h3>New Contact Form Message</h3>
          <p><strong>Name:</strong> ${formData.name}</p>
          <p><strong>Email:</strong> ${formData.email}</p>
          <p><strong>Phone:</strong> ${formData.phone || 'Not provided'}</p>
          <p><strong>Message:</strong></p>
          <p>${formData.message.replace(/\n/g, '<br>')}</p>
        `
      })
    });
    
    const result = await response.json();
    console.log('Brevo response:', result);
    return response.ok;
  } catch (error) {
    console.error('Brevo failed:', error);
    return false;
  }
};