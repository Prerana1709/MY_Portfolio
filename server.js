import http from 'http';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import crypto from 'crypto';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 5001;
const DATA_FILE = path.join(__dirname, 'src', 'data', 'messages.json');

// Configure Email Transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.SMTP_USER || 'suryawanshiprerana107@gmail.com',
    pass: process.env.SMTP_PASS,
  },
});

// Helper to ensure data file exists
async function ensureDataFile() {
  try {
    await fs.access(DATA_FILE);
  } catch {
    // If folder doesn't exist, create it
    await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
    // Write empty array
    await fs.writeFile(DATA_FILE, JSON.stringify([], null, 2), 'utf8');
  }
}

const server = http.createServer(async (req, res) => {
  // CORS Headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  // Handle contact POST
  if (req.method === 'POST' && req.url === '/api/contact') {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });

    req.on('end', async () => {
      try {
        const payload = JSON.parse(body);
        const { name, email, message } = payload;

        // Basic validation
        if (!name || !email || !message) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: false, error: 'All fields (name, email, message) are required.' }));
          return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: false, error: 'Invalid email address.' }));
          return;
        }

        await ensureDataFile();

        // Read existing messages
        const data = await fs.readFile(DATA_FILE, 'utf8');
        const messages = JSON.parse(data);

        // Add new message
        const newMessage = {
          id: crypto.randomUUID(),
          name,
          email,
          message,
          timestamp: new Date().toISOString()
        };

        messages.push(newMessage);

        // Write back
        await fs.writeFile(DATA_FILE, JSON.stringify(messages, null, 2), 'utf8');

        console.log(`[Server] New message saved from ${email}`);

        // Try forwarding to email if credentials exist
        if (process.env.SMTP_PASS && process.env.SMTP_PASS !== 'your_gmail_app_password_here') {
          const mailOptions = {
            from: `"${name}" <${process.env.SMTP_USER || 'suryawanshiprerana107@gmail.com'}>`,
            to: process.env.SMTP_USER || 'suryawanshiprerana107@gmail.com',
            replyTo: email,
            subject: `Portfolio Contact: ${name}`,
            text: `You received a new message from your portfolio contact form:

Name: ${name}
Email: ${email}
Message:
${message}

---
Timestamp: ${new Date().toLocaleString()}`
          };

          transporter.sendMail(mailOptions, (err, info) => {
            if (err) {
              console.error('[Server] Failed to send email notification:', err);
            } else {
              console.log('[Server] Email notification sent successfully:', info.response);
            }
          });
        } else {
          console.log('[Server] SMTP_PASS not set. Skipping email forwarding (fallback to messages.json only).');
        }

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: true, message: 'Your message has been successfully saved!' }));

      } catch (err) {
        console.error('[Server] Error processing contact payload:', err);
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, error: 'Internal server error.' }));
      }
    });
  } else {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Route not found' }));
  }
});

server.listen(PORT, () => {
  console.log(`[Server] Live on http://localhost:${PORT}`);
});
