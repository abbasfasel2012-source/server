const mineflayer = require('mineflayer');
const express = require('express');
const app = express();

// إعداد سيرفر ويب بسيط لإبقاء البوت حياً (مهم جداً للـ 24/7)
app.get('/', (req, res) => res.send('Bot is online!'));
app.listen(3000, () => console.log('Web server is ready on port 3000'));

// إعدادات البوت - قم بتغييرها بما يناسب سيرفرك
const botOptions = {
    host: 'your-server.aternos.me', // ضع رابط سيرفرك هنا
    port: 25565,                  // البورت الافتراضي
    username: 'AFK_Worker',       // اسم البوت داخل السيرفر
    version: '1.20.1'             // تأكد من مطابقة نسخة سيرفرك
};

function createBot() {
    const bot = mineflayer.createBot(botOptions);

    bot.on('login', () => {
        console.log('✅ البوت دخل السيرفر بنجاح!');
    });

    bot.on('spawn', () => {
        console.log('Bot spawned in the world');
        // حركة بسيطة كل دقيقة لمنع الطرد (Anti-AFK)
        setInterval(() => {
            bot.setControlState('jump', true);
            setTimeout(() => bot.setControlState('jump', false), 500);
        }, 60000);
    });

    // إعادة الاتصال التلقائي في حال انقطع الاتصال أو توقف السيرفر
    bot.on('end', () => {
        console.log('❌ انقطع الاتصال، جاري إعادة المحاولة خلال 30 ثانية...');
        setTimeout(createBot, 30000);
    });

    bot.on('error', (err) => console.log('⚠️ خطأ:', err));
}

createBot();