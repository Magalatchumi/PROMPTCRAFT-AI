/* ==========================================
   PROMPTCRAFT AI - BEGINNER JAVASCRIPT
   ========================================== */

// Game Variables
let currentLevel = 1;
let gameScore = 0;
let attempts = 0;
let hintsUsed = 0;
let maxHints = 2;
let timeLeft = 60;
let timerRunning = false;

// Sample prompts for demo (in real app, these come from server)
const prompts = [
    {
        id: 1,
        image: "https://via.placeholder.com/300?text=Cyberpunk+Cat",
        prompt: "Cyberpunk neon cat wearing sunglasses on a giant donut in space",
        hints: ["Think cyberpunk", "There's a cat", "Space background"],
        difficulty: "Medium"
    },
    {
        id: 2,
        image: "https://via.placeholder.com/300?text=Mountain+Forest",
        prompt: "Misty mountain forest with golden hour lighting and deer",
        hints: ["Nature scene", "Animals present", "Golden light"],
        difficulty: "Medium"
    },
    {
        id: 3,
        image: "https://via.placeholder.com/300?text=Fantasy+Castle",
        prompt: "Fantasy castle floating in clouds with dragons flying",
        hints: ["Fantasy theme", "Sky setting", "Large creatures"],
        difficulty: "Hard"
    }
];

// ==========================================
// NAVIGATION FUNCTIONS
// ==========================================

// Go to home page
function goToHome() {
    window.location.href = "index.html";
}

// Go to how-to-play page
function goToHowToPlay() {
    window.location.href = "how-to-play.html";
}

// Go to game page
function goToGame() {
    window.location.href = "game.html";
    // Initialize game when page loads
    setTimeout(initGame, 100);
}

// ==========================================
// GAME INITIALIZATION
// ==========================================

function initGame() {
    // Check if we're on game page
    if (document.getElementById('timerDisplay')) {
        // Set current level display
        document.getElementById('currentLevel').textContent = currentLevel;
        document.getElementById('gameScore').textContent = gameScore;
        
        // Initialize character counter
        const promptInput = document.getElementById('promptInput');
        if (promptInput) {
            promptInput.addEventListener('input', updateCharCount);
        }
        
        // Start timer
        startTimer();
    }
}

// Update character count
function updateCharCount() {
    const promptInput = document.getElementById('promptInput');
    const charCount = promptInput.value.length;
    document.getElementById('charCount').textContent = charCount;
}

// ==========================================
// TIMER FUNCTIONS
// ==========================================

function startTimer() {
    timeLeft = 60;
    timerRunning = true;
    
    const timerInterval = setInterval(() => {
        timeLeft--;
        document.getElementById('timerDisplay').textContent = timeLeft;
        
        // Change color when time is low
        if (timeLeft <= 10) {
            document.getElementById('timerDisplay').style.color = '#FF0099';
        }
        
        // Time up!
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            timerRunning = false;
            timeUpModal();
        }
    }, 1000);
}

// ==========================================
// GAME FUNCTIONS
// ==========================================

// Submit user's guess
function submitGuess() {
    const promptInput = document.getElementById('promptInput');
    const userGuess = promptInput.value.trim();
    
    // Check if input is empty
    if (userGuess === "") {
        alert("Please type your prompt first!");
        return;
    }
    
    // Calculate score (simple similarity calculation)
    const score = calculateScore(userGuess);
    
    // Update attempts
    attempts++;
    document.getElementById('attempts').textContent = attempts;
    document.getElementById('roundScore').textContent = score + "%";
    
    // Show result modal
    showResultModal(score, userGuess);
}

// Calculate similarity score (beginner version)
function calculateScore(userGuess) {
    // This is a simple demo - in real app, this would use advanced NLP
    const keywords = [
        "cyberpunk", "neon", "cat", "sunglasses", 
        "donut", "space", "futuristic", "glowing"
    ];
    
    let matched = 0;
    
    // Check how many keywords user got
    keywords.forEach(keyword => {
        if (userGuess.toLowerCase().includes(keyword)) {
            matched++;
        }
    });
    
    // Calculate percentage
    const score = Math.floor((matched / keywords.length) * 100);
    
    return Math.min(score, 98); // Cap at 98%
}

// Get a hint
function getHint() {
    const hintsLeft = maxHints - hintsUsed;
    
    // Check if hints available
    if (hintsLeft <= 0) {
        alert("No hints left!");
        return;
    }
    
    hintsUsed++;
    document.getElementById('hintsLeft').textContent = hintsLeft - 1;
    
    // Get a random hint from current prompt
    const currentPrompt = prompts[0]; // Demo uses first prompt
    const randomHint = currentPrompt.hints[hintsUsed - 1];
    
    // Show hint
    const hintBox = document.getElementById('hintBox');
    document.getElementById('hintText').textContent = randomHint;
    hintBox.style.display = 'block';
}

// Close hint
function closeHint() {
    document.getElementById('hintBox').style.display = 'none';
}

// ==========================================
// MODAL FUNCTIONS
// ==========================================

// Show result modal
function showResultModal(score, userGuess) {
    // Stop timer
    timerRunning = false;
    
    const resultModal = document.getElementById('resultModal');
    
    // Update modal content
    document.getElementById('modalScore').textContent = score + "%";
    document.getElementById('correctKeywords').textContent = 
        "cyberpunk, neon, cat, space";
    document.getElementById('missingKeywords').textContent = 
        "glowing, futuristic";
    document.getElementById('originalPrompt').textContent = 
        "Cyberpunk glowing neon cat in space";
    
    // Show next level button if score >= 90
    if (score >= 90) {
        document.getElementById('nextLevelBtn').style.display = 'inline-block';
        showLevelCompleteModal(score);
    }
    
    // Show result modal
    resultModal.style.display = 'flex';
}

// Show level complete modal
function showLevelCompleteModal(score) {
    const completeModal = document.getElementById('completeModal');
    
    // Update points (example: 100 per 10% of score)
    const points = score * 2.5;
    
    document.getElementById('completeScore').textContent = score + "%";
    document.getElementById('completeTime').textContent = (60 - timeLeft) + "s";
    document.getElementById('completeAttempts').textContent = attempts;
    
    // Update game score
    gameScore += Math.floor(points);
    document.getElementById('gameScore').textContent = gameScore;
    
    completeModal.style.display = 'flex';
}

// Show time up modal
function timeUpModal() {
    const timeUpModal = document.getElementById('timeUpModal');
    
    document.getElementById('timeUpPrompt').textContent = 
        "Cyberpunk glowing neon cat in space";
    document.getElementById('timeUpGuess').textContent = 
        document.getElementById('promptInput').value || "(No guess)";
    document.getElementById('timeUpScore').textContent = "0%";
    
    timeUpModal.style.display = 'flex';
}

// Try again (reset level)
function tryAgain() {
    // Hide modals
    document.getElementById('resultModal').style.display = 'none';
    document.getElementById('timeUpModal').style.display = 'none';
    document.getElementById('completeModal').style.display = 'none';
    
    // Reset variables
    attempts = 0;
    hintsUsed = 0;
    document.getElementById('attempts').textContent = '0';
    document.getElementById('hintsLeft').textContent = maxHints;
    document.getElementById('roundScore').textContent = '0%';
    document.getElementById('promptInput').value = '';
    document.getElementById('charCount').textContent = '0';
    document.getElementById('hintBox').style.display = 'none';
    
    // Restart timer
    startTimer();
}

// Next level
function nextLevel() {
    currentLevel++;
    
    // Hide modals
    document.getElementById('resultModal').style.display = 'none';
    document.getElementById('completeModal').style.display = 'none';
    
    // Reset level variables
    attempts = 0;
    hintsUsed = 0;
    
    // Update display
    document.getElementById('currentLevel').textContent = currentLevel;
    document.getElementById('attempts').textContent = '0';
    document.getElementById('hintsLeft').textContent = maxHints;
    document.getElementById('roundScore').textContent = '0%';
    document.getElementById('promptInput').value = '';
    document.getElementById('charCount').textContent = '0';
    document.getElementById('hintBox').style.display = 'none';
    document.getElementById('timerDisplay').style.color = '#00FFFF';
    
    // Restart timer
    startTimer();
}

// ==========================================
// INITIALIZE ON PAGE LOAD
// ==========================================

window.addEventListener('load', function() {
    initGame();
});
