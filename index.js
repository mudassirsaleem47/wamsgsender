const { default: makeWASocket, DisconnectReason, useMultiFileAuthState } = require('@whiskeysockets/baileys');
const qrcode = require('qrcode-terminal');
const readline = require('readline');
const P = require('pino');

// Create readline interface
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Utility function to ask questions
function question(query) {
    return new Promise(resolve => rl.question(query, resolve));
}

// Sleep function
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Get random delay
function getRandomDelay(baseDelay, useRandom) {
    if (!useRandom) return baseDelay * 1000;
    
    const variation = baseDelay * 0.2;
    const randomDelay = baseDelay + (Math.random() * variation * 2 - variation);
    return Math.floor(randomDelay * 1000);
}

console.log('╔════════════════════════════════════════════════════════════╗');
console.log('║     WhatsApp Bulk Messenger - Baileys API                  ║');
console.log('║     Made with ❤️ by Mudassir Developer                     ║');
console.log('╚════════════════════════════════════════════════════════════╝');
console.log('');

// Main function
async function startWhatsApp() {
    // Load auth state
    const { state, saveCreds } = await useMultiFileAuthState('auth_info_baileys');
    
    // Create socket
    const sock = makeWASocket({
        auth: state,
        printQRInTerminal: false,
        logger: P({ level: 'silent' })
    });
    
    // Handle connection updates
    sock.ev.on('connection.update', async (update) => {
        const { connection, lastDisconnect, qr } = update;
        
        if (qr) {
            console.log('📱 QR Code Generate Hua Hai!');
            console.log('📱 Apne phone se WhatsApp kholo aur scan karo:\n');
            qrcode.generate(qr, { small: true });
            console.log('\n⏳ QR code scan hone ka intezaar kar raha hun...\n');
        }
        
        if (connection === 'close') {
            const shouldReconnect = lastDisconnect?.error?.output?.statusCode !== DisconnectReason.loggedOut;
            console.log('⚠️  Connection closed. Reconnecting:', shouldReconnect);
            
            if (shouldReconnect) {
                startWhatsApp();
            }
        } else if (connection === 'open') {
            console.log('✅ WhatsApp Connected Successfully!\n');
            console.log('════════════════════════════════════════════════════════════\n');
            
            await startBulkMessaging(sock);
        }
    });
    
    // Save credentials
    sock.ev.on('creds.update', saveCreds);
}

// Bulk messaging function
async function startBulkMessaging(sock) {
    try {
        // Get message
        console.log('📝 Message Input:');
        const message = await question('Enter your message: ');
        
        if (!message.trim()) {
            console.log('❌ Message khali nahi ho sakta!');
            rl.close();
            process.exit(1);
        }
        
        console.log('');
        
        // Ask for mode
        console.log('📊 Select Mode:');
        console.log('1. Multiple contacts ko ek message');
        console.log('2. Ek contact ko multiple times message (Repetition)\n');
        
        const modeInput = await question('Select mode (1 or 2): ');
        const mode = parseInt(modeInput) || 1;
        
        console.log('');
        
        let contacts = [];
        let repetitions = 1;
        
        if (mode === 2) {
            // Repetition mode
            console.log('📞 Contact Number:');
            console.log('(Format: Country code ke saath, e.g., 923001234567)\n');
            
            const contactInput = await question('Enter contact number: ');
            
            if (!contactInput.trim() || !/^\d+$/.test(contactInput.trim())) {
                console.log('❌ Valid contact number chahiye!');
                rl.close();
                process.exit(1);
            }
            
            contacts = [contactInput.trim()];
            
            console.log('');
            const repInput = await question('Kitni baar message send karna hai? (default 1): ');
            repetitions = parseInt(repInput) || 1;
            
            if (repetitions < 1) {
                console.log('❌ Kam se kam 1 repetition chahiye!');
                rl.close();
                process.exit(1);
            }
            
        } else {
            // Multiple contacts mode
            console.log('📞 Contact Numbers Input:');
            console.log('(Format: Country code ke saath, e.g., 923001234567)');
            console.log('(Multiple numbers: comma ya newline se separate karo)\n');
            
            const contactsInput = await question('Enter contact numbers: ');
            
            if (!contactsInput.trim()) {
                console.log('❌ Kam se kam ek contact number chahiye!');
                rl.close();
                process.exit(1);
            }
            
            // Parse contacts
            contacts = contactsInput
                .split(/[\n,]/)
                .map(c => c.trim())
                .filter(c => c.length > 0)
                .filter(c => /^\d+$/.test(c));
            
            if (contacts.length === 0) {
                console.log('❌ Koi valid contact number nahi mila!');
                rl.close();
                process.exit(1);
            }
        }
        
        console.log(`\n✅ ${contacts.length} contact(s) found!`);
        if (mode === 2) {
            console.log(`✅ ${repetitions} repetition(s) per contact!\n`);
        } else {
            console.log('');
        }
        
        // No delay - send immediately
        const delay = 0;
        const useRandom = false;
        
        console.log('');
        console.log('════════════════════════════════════════════════════════════');
        console.log(`📊 Summary:`);
        console.log(`   Mode: ${mode === 2 ? 'Repetition Mode' : 'Multiple Contacts Mode'}`);
        console.log(`   Message: "${message.substring(0, 50)}${message.length > 50 ? '...' : ''}"`);
        console.log(`   Contacts: ${contacts.length}`);
        if (mode === 2) {
            console.log(`   Repetitions: ${repetitions} times per contact`);
            console.log(`   Total Messages: ${contacts.length * repetitions}`);
        }
        console.log(`   Delay: No delay (instant sending)`);
        console.log('════════════════════════════════════════════════════════════\n');
        
        const confirm = await question('Start sending? (y/n): ');
        
        if (confirm.toLowerCase() !== 'y') {
            console.log('❌ Cancelled by user.');
            rl.close();
            process.exit(0);
        }
        
        console.log('\n🚀 Starting bulk message sending...\n');
        
        // Send messages
        let successCount = 0;
        let failCount = 0;
        let totalMessages = contacts.length * repetitions;
        let messagesSent = 0;
        
        for (let i = 0; i < contacts.length; i++) {
            const contact = contacts[i];
            const jid = `${contact}@s.whatsapp.net`;
            
            // Check if number exists (once per contact)
            try {
                const [result] = await sock.onWhatsApp(contact);
                
                if (!result || !result.exists) {
                    console.log(`❌ ${contact} - Number not registered on WhatsApp`);
                    failCount += repetitions;
                    continue;
                }
            } catch (error) {
                console.log(`❌ ${contact} - Failed to verify: ${error.message}`);
                failCount += repetitions;
                continue;
            }
            
            // Send message(s) to this contact
            for (let r = 0; r < repetitions; r++) {
                messagesSent++;
                
                try {
                    if (repetitions > 1) {
                        console.log(`[${messagesSent}/${totalMessages}] Sending to ${contact} (${r + 1}/${repetitions})...`);
                    } else {
                        console.log(`[${messagesSent}/${totalMessages}] Sending to ${contact}...`);
                    }
                    
                    // Send message
                    await sock.sendMessage(jid, { text: message });
                    
                    console.log(`   ✅ Sent successfully!`);
                    successCount++;
                    
                } catch (error) {
                    console.log(`   ❌ Failed: ${error.message}`);
                    failCount++;
                }
            }
        }
        
        // Summary
        console.log('\n════════════════════════════════════════════════════════════');
        console.log('📊 Bulk Messaging Complete!');
        console.log(`   ✅ Successful: ${successCount}`);
        console.log(`   ❌ Failed: ${failCount}`);
        console.log(`   📝 Total: ${contacts.length}`);
        console.log('════════════════════════════════════════════════════════════\n');
        
        rl.close();
        process.exit(0);
        
    } catch (error) {
        console.error('❌ Error:', error);
        rl.close();
        process.exit(1);
    }
}

// Start
console.log('🔄 WhatsApp Client Initialize Ho Raha Hai...\n');
startWhatsApp();
