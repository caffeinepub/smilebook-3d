export const NOTIFICATIONS_POLICY = {
  EMAIL_ENABLED: false,
  SMS_ENABLED: false,
  WHATSAPP_ENABLED: false,
  
  getConfirmationMessage: () => 
    'Your request has been submitted successfully! Our team will review it and get back to you soon.',
  
  getBookingConfirmationMessage: () =>
    'Your appointment has been booked successfully! We will contact you to confirm the details.',
};
