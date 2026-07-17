import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';

dotenv.config();

const token = process.env.TELEGRAM_BOT_TOKEN;

if (!token || token.includes('your_') || token.trim() === '') {
  console.error('Error: Please configure your TELEGRAM_BOT_TOKEN inside the .env file first!');
  process.exit(1);
}

console.log('Checking for messages sent to the bot...');
console.log('Please search for @BigRigLeads_Bot in Telegram, click "/start" or send a message, then wait.');

const checkUpdates = async () => {
  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/getUpdates`);
    const data = await response.json();

    if (!data.ok) {
      console.error('Telegram API Error:', data.description);
      console.log('Ensure you have sent at least one message to the bot first.');
      process.exit(1);
    }

    const updates = data.result;
    if (updates.length === 0) {
      console.log('No messages found yet. Waiting 4 seconds... (Go message the bot!)');
      setTimeout(checkUpdates, 4000);
      return;
    }

    // Get the most recent chat ID
    const lastUpdate = updates[updates.length - 1];
    const messageObj = lastUpdate.message || lastUpdate.edited_message;
    
    if (messageObj && messageObj.chat) {
      const chatId = messageObj.chat.id;
      const sender = messageObj.from ? messageObj.from.first_name : 'User';

      console.log(`\n🎉 Found Chat ID: ${chatId} from "${sender}"!`);
      
      // Update .env file
      const envPath = path.resolve('.env');
      let envContent = '';
      if (fs.existsSync(envPath)) {
        envContent = fs.readFileSync(envPath, 'utf8');
      }

      // Replace or append TELEGRAM_CHAT_ID
      if (envContent.includes('TELEGRAM_CHAT_ID=')) {
        envContent = envContent.replace(/TELEGRAM_CHAT_ID=.*/, `TELEGRAM_CHAT_ID=${chatId}`);
      } else {
        envContent += `\nTELEGRAM_CHAT_ID=${chatId}`;
      }

      fs.writeFileSync(envPath, envContent, 'utf8');
      console.log('Successfully updated .env file with your TELEGRAM_CHAT_ID!');
      console.log('You can now run "npm run server" to test form submissions.');
    } else {
      console.log('Message format unexpected. Retrying in 4 seconds...');
      setTimeout(checkUpdates, 4000);
    }
  } catch (error) {
    console.error('Error checking updates:', error);
    setTimeout(checkUpdates, 4000);
  }
};

checkUpdates();
