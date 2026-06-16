# PROMPTCRAFT AI - Beginner Project Guide

Welcome! This is a **beginner-friendly web development project** to learn HTML, CSS, and JavaScript.

## 📁 Project Structure

```
PROMPTCRAFT AI/
├── index.html           (Home page)
├── how-to-play.html     (Tutorial page)
├── game.html            (Game screen)
├── style.css            (All styling)
├── script.js            (All JavaScript)
└── README.md            (This file)
```

## 🚀 How to Run

1. Download all files into one folder
2. Open `index.html` in your web browser
3. That's it! No server needed.

## 📚 What Each File Does

### HTML Files (Structure)
- **index.html** - Home page with features and stats
- **how-to-play.html** - Tutorial explaining the game
- **game.html** - Main game screen where you play

### CSS File (Styling)
- **style.css** - All colors, fonts, layouts, and designs

### JavaScript File (Functionality)
- **script.js** - All interactive features (buttons, timers, modals)

## 🎮 Game Flow

1. User opens **index.html** (Home)
2. Click "How to Play" → goes to **how-to-play.html**
3. Click "Play Now" → goes to **game.html** (Game starts)
4. Submit guess → Score appears in modal popup
5. Get hint → Displays helpful clue

## 🔧 How the Code Works (Simple Explanation)

### HTML (What you see)
```html
<button onclick="goToGame()">Play Now</button>
```
- Creates a clickable button
- `onclick` calls the `goToGame()` function

### CSS (How it looks)
```css
.btn-primary {
    background-color: #0066FF;
    color: white;
    padding: 12px 30px;
}
```
- Makes buttons blue with white text
- Adds space inside the button (padding)

### JavaScript (How it works)
```javascript
function goToGame() {
    window.location.href = "game.html";
}
```
- When button clicked, takes you to game.html page
- `window.location.href` changes the page URL

## 💡 Key Functions Explained

### Navigation
```javascript
goToHome()      // Takes to home page
goToHowToPlay() // Takes to how-to-play page
goToGame()      // Takes to game page
```

### Game Logic
```javascript
submitGuess()       // Check user's answer
calculateScore()    // Calculate similarity score
getHint()          // Show helpful hint
startTimer()       // Start 60-second timer
```

### Modals (Popups)
```javascript
showResultModal()         // Show score result
showLevelCompleteModal()  // Show level cleared message
timeUpModal()            // Show time is up message
```

## 🎨 Colors Used

- **Primary Blue:** #0066FF (buttons)
- **Accent Cyan:** #00FFFF (titles, highlights)
- **Secondary Pink:** #FF0099 (accents)
- **Dark Background:** #0D0D0D (main background)
- **Light Background:** #1A1A1A (cards)

## 📱 Responsive Design

The website works on:
- ✅ Desktop computers
- ✅ Tablets
- ✅ Mobile phones

CSS `@media` queries handle different screen sizes automatically.

## 🔄 How Timer Works

```javascript
let timeLeft = 60;  // Start at 60 seconds

const timerInterval = setInterval(() => {
    timeLeft--;                    // Decrease by 1
    document.getElementById('timerDisplay')
        .textContent = timeLeft;   // Update display
    
    if (timeLeft <= 0) {
        clearInterval(timerInterval);  // Stop timer
        timeUpModal();              // Show time up message
    }
}, 1000);  // Run every 1000 milliseconds (1 second)
```

## 📊 How Score Calculation Works

1. User types their prompt
2. JavaScript counts how many keywords match
3. Calculates: `(matched keywords / total keywords) × 100 = score %`
4. Score >= 90% = Level cleared!

Example:
```javascript
if (userGuess.includes("cyberpunk")) matched++;  // +1
if (userGuess.includes("neon")) matched++;       // +1
// ... and so on
```

## 🎯 Learning Tips

1. **Start with HTML** - Understand the structure
2. **Then CSS** - Learn how to style elements
3. **Finally JavaScript** - Add interactivity
4. **Modify and experiment** - Change colors, text, values
5. **Open console** - Press F12 to see errors/debug

## 📝 Common Things to Customize

### Change Title
In `index.html`, find: `<title>PROMPTCRAFT AI</title>`

### Change Colors
In `style.css`, find: `:root { --primary-color: #0066FF; }`

### Change Button Text
In `index.html`, find: `<button>Start Game</button>`

### Change Game Time
In `script.js`, find: `timeLeft = 60;` (change 60 to another number)

## ❓ FAQ

**Q: How do I change the AI image?**
A: In `game.html`, change the `src` in: 
```html
<img src="https://via.placeholder.com/300?text=AI+Generated+Image">
```

**Q: How do I add more levels?**
A: In `script.js`, add to the `prompts` array:
```javascript
{
    id: 4,
    image: "url-to-image",
    prompt: "Your prompt here",
    hints: ["Hint 1", "Hint 2"],
    difficulty: "Easy"
}
```

**Q: How do I connect to a real backend?**
A: Use JavaScript `fetch()` to get data from a server (advanced topic)

## 🐛 Debugging Tips

1. **Open Browser Console** - Press F12, click "Console"
2. **Check for errors** - Red messages show what's wrong
3. **Use `console.log()`** - Print variables to debug:
```javascript
console.log("Score is: " + score);
```
4. **Check element styles** - Inspect HTML element (Right-click → Inspect)

## 📖 Learning Resources

- **HTML Tutorial:** https://www.w3schools.com/html/
- **CSS Tutorial:** https://www.w3schools.com/css/
- **JavaScript Tutorial:** https://www.w3schools.com/js/
- **MDN Web Docs:** https://developer.mozilla.org/

## ✨ Project Features Explained

- **Responsive Design** - Works on all devices
- **Modal Popups** - Show results without page change
- **Timer System** - Countdown for each level
- **Score Calculation** - Automatic feedback
- **Hint System** - Limited helpful hints
- **Level Progression** - Go to next level after clearing

## 🎓 What You'll Learn

✅ HTML structure and semantic elements
✅ CSS styling and responsive design
✅ JavaScript DOM manipulation
✅ Event handling (onclick)
✅ Functions and variables
✅ Conditionals (if/else)
✅ Loops (for each)
✅ Working with arrays
✅ Timer and interval functions
✅ Modal windows

## 🎉 Congratulations!

You now have a fully functional game website! 
Keep learning, keep experimenting, and have fun coding! 🚀

---

**Questions?** Check the code comments or explore W3Schools tutorials.
**Found a bug?** Open browser console (F12) to see what went wrong!

Happy coding! 💻✨
