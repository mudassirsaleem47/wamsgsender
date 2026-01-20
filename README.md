# 📱 WhatsApp Bulk Messenger - Node.js API Version

**Unlimited bulk messages send karo WhatsApp API use karke!**

## ✨ Features

- ✅ **API-Based** - whatsapp-web.js library (official wrapper)
- ✅ **Unlimited Messages** - Koi limit nahi
- ✅ **QR Code Authentication** - Ek baar scan karo, session save hota hai
- ✅ **Smart Delays** - Customizable delays with random variation
- ✅ **Number Validation** - Check karta hai number WhatsApp par registered hai ya nahi
- ✅ **Progress Tracking** - Real-time progress terminal mein
- ✅ **Error Handling** - Failed messages ko track karta hai
- ✅ **CLI Interface** - Simple command-line interface

## 🚀 Installation

### Prerequisites
- **Node.js** (v14 ya usse upar) - [Download here](https://nodejs.org/)

### Setup Steps

1. **Folder mein jao**
   ```bash
   cd "c:\msg s"
   ```

2. **Dependencies Install Karo**
   ```bash
   npm install
   ```

3. **Script Run Karo**
   ```bash
   npm start
   ```
   ya
   ```bash
   node index.js
   ```

## 📖 How to Use

### First Time Setup

1. **Script Run Karo**
   ```bash
   npm start
   ```

2. **QR Code Scan Karo**
   - Terminal mein QR code dikhega
   - Apne phone se WhatsApp kholo
   - Settings > Linked Devices > Link a Device
   - QR code scan karo

3. **Session Save Hoga**
   - Pehli baar QR scan karna padega
   - Baad mein automatic login hoga
   - Session `.wwebjs_auth/` folder mein save hota hai

### Sending Messages

1. **Message Enter Karo**
   ```
   Enter your message: Hello! This is a test message.
   ```

2. **Contact Numbers Enter Karo**
   ```
   Enter contact numbers: 923001234567, 923007654321
   ```
   
   **Format:**
   - Country code ke saath (e.g., 923001234567 for Pakistan)
   - Multiple numbers: comma ya newline se separate
   - Sirf numbers (+ sign nahi)

3. **Delay Settings**
   ```
   Delay between messages (seconds, default 5): 7
   Use random delay variation? (y/n, default y): y
   ```

4. **Confirm & Send**
   ```
   Start sending? (y/n): y
   ```

5. **Progress Dekhte Raho**
   ```
   [1/2] Sending to 923001234567...
      ✅ Sent successfully!
      ⏳ Waiting 7s before next message...

   [2/2] Sending to 923007654321...
      ✅ Sent successfully!
   ```

## ⚙️ Configuration

### Delay Settings
- **Minimum**: 3 seconds recommended
- **Default**: 5 seconds
- **Random Variation**: ±20% variation for natural behavior

### Contact Format
- **Pakistan**: 923001234567
- **India**: 919876543210
- **USA**: 11234567890
- **Format**: CountryCode + Number (no + or spaces)

## 🎯 Examples

### Example 1: Simple Message
```bash
npm start

# Input:
Message: Hello from WhatsApp Bulk Messenger!
Contacts: 923001234567
Delay: 5
Random: y
```

### Example 2: Multiple Contacts
```bash
npm start

# Input:
Message: Special offer! 50% discount today only!
Contacts: 923001234567, 923007654321, 923009876543
Delay: 8
Random: y
```

### Example 3: Newline Separated
```bash
npm start

# Input:
Message: Meeting reminder for tomorrow at 10 AM
Contacts: 
923001234567
923007654321
923009876543
Delay: 6
Random: y
```

## 🐛 Troubleshooting

### QR Code Nahi Dikh Raha?
- Terminal window bada karo
- Font size adjust karo
- Agar phir bhi issue hai, phone se manually link karo

### "Number not registered on WhatsApp"
- Number WhatsApp par registered nahi hai
- Number format check karo (country code sahi hai?)
- + sign ya spaces na ho

### Session Expire Ho Gaya?
- `.wwebjs_auth` folder delete karo
- Script phir se run karo
- QR code phir se scan karo

### Messages Send Nahi Ho Rahe?
- Internet connection check karo
- WhatsApp account ban to nahi?
- Delay kam se kam 5 seconds rakho

### "Error: Execution context was destroyed"
- Script restart karo
- Session folder delete karke phir se QR scan karo

## ⚠️ Important Warnings

> **WhatsApp Terms of Service**: Bulk messaging WhatsApp ke terms ke against ho sakta hai. Responsibly use karo.

> **Account Ban Risk**: Zyada messages bhejne se account ban ho sakta hai. Proper delays set karo (minimum 5 seconds).

> **Rate Limiting**: WhatsApp rate limits apply karta hai. 50-100 messages ke baad break lo.

> **Educational Purpose**: Ye tool educational purposes ke liye hai. Commercial use ke liye WhatsApp Business API use karo.

## 📁 Project Structure

```
c:\msg s\
├── index.js              # Main application file
├── package.json          # Node.js configuration
├── .gitignore           # Git ignore rules
├── README.md            # This file
└── .wwebjs_auth/        # Session data (auto-generated)
```

## 🔧 Technical Details

### Dependencies
- **whatsapp-web.js** (v1.23.0) - WhatsApp Web API wrapper
- **qrcode-terminal** (v0.12.0) - QR code display in terminal
- **readline** (v1.3.0) - CLI input handling

### How It Works
1. Uses Puppeteer to control WhatsApp Web
2. Authenticates via QR code (one-time)
3. Saves session for future use
4. Sends messages via WhatsApp Web API
5. Validates numbers before sending
6. Tracks success/failure rates

## 👨‍💻 Developer

**Made with ❤️ by Mudassir Developer**

## 📄 Version

**v1.0.0** - Initial Release (Node.js API Version)

---

**Happy Messaging! 🚀**

## 🆘 Need Help?

Agar koi issue aa raha hai to:
1. Error message carefully padho
2. Troubleshooting section check karo
3. Internet connection stable hai?
4. Node.js properly install hai? (`node --version` check karo)
