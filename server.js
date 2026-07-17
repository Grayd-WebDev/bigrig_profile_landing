import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Telegram Bot details from env
const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID;

// Custom in-memory rate limiter to prevent flooding (max 5 submissions per minute per IP)
const ipSubmissionCache = new Map();
const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute
const MAX_SUBMISSIONS = 5;

const rateLimiter = (req, res, next) => {
  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
  const now = Date.now();
  
  if (!ipSubmissionCache.has(ip)) {
    ipSubmissionCache.set(ip, []);
  }
  
  const timestamps = ipSubmissionCache.get(ip).filter(time => now - time < RATE_LIMIT_WINDOW);
  
  if (timestamps.length >= MAX_SUBMISSIONS) {
    console.warn(`Rate limit triggered for IP: ${ip}`);
    return res.status(429).json({ error: 'Too many requests. Please try again in a minute.' });
  }
  
  timestamps.push(now);
  ipSubmissionCache.set(ip, timestamps);
  next();
};

// Input sanitization to prevent injection attacks and limit input length
const sanitizeString = (str) => {
  if (typeof str !== 'string') return '';
  // Remove HTML / Script tags
  return str.replace(/<[^>]*>/g, '').trim().substring(0, 150);
};

app.post('/api/contact', rateLimiter, async (req, res) => {
  const { name, contact, company, source, timestamp, website } = req.body;

  // Bot detection: Honeypot check (field "website" should be empty)
  if (website) {
    console.warn('Spam bot detected and blocked via honeypot field.');
    // Deceive the bot by returning 200 success
    return res.status(200).json({ success: true, message: 'Lead received successfully' });
  }

  // Sanitize all inputs
  const cleanContact = sanitizeString(contact);
  const cleanName = sanitizeString(name);
  const cleanCompany = sanitizeString(company);
  const cleanSource = sanitizeString(source);

  // Simple validation
  if (!cleanContact) {
    return res.status(400).json({ error: 'Contact detail is required' });
  }

  // Format a clean Markdown message for Telegram
  const message = `
📦 *New Lead from Big Rig Marketing*
---------------------------------------
👤 *Name:* ${cleanName || 'N/A'}
📞 *Contact:* ${cleanContact}
🏢 *Company:* ${cleanCompany || 'N/A'}
📂 *Source:* ${cleanSource || 'Website Form'}
⏰ *Received:* ${new Date(timestamp || Date.now()).toLocaleString()}
---------------------------------------
`;

  try {
    if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
      console.warn('Telegram bot credentials are not configured in environment variables');
      return res.status(200).json({ 
        success: true, 
        message: 'Lead received successfully (simulation mode, bot not configured)' 
      });
    }

    const tgUrl = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
    const response = await fetch(tgUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: message,
        parse_mode: 'Markdown',
      }),
    });

    const data = await response.json();

    if (response.ok && data.ok) {
      return res.status(200).json({ success: true, message: 'Notification sent' });
    } else {
      console.error('Telegram bot API error:', data);
      return res.status(522).json({ error: 'Failed to send notification via Telegram' });
    }
  } catch (error) {
    console.error('Server error handling lead:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

app.listen(PORT, () => {
  console.log(`Backend server is running on port ${PORT}`);
});
