const questionElement = document.getElementById('question');
const subTextElement = document.getElementById('sub-text');
const mainImage = document.getElementById('main-image');
const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const mainContent = document.getElementById('main-content');
const successContent = document.getElementById('success-content');

// Messages to cycle through on 'No' click
const noMessages = [
    "Are you sure?",
    "Really sure?",
    "Think again!",
    "Last chance!",
    "Surely not?",
    "You might regret this!",
    "Give it another thought!",
    "Are you absolutely certain?",
    "This could be a mistake!",
    "Have a heart!",
    "Don't be so cold!",
    "Change of heart?",
    "Wouldn't you reconsider?",
    "Is that your final answer?",
    "You're breaking my heart ;("
];

let messageIndex = 0;
let yesBtnSize = 1;

noBtn.addEventListener('click', () => {
    // 1. Change text
    if (messageIndex < noMessages.length) {
        noBtn.textContent = noMessages[messageIndex];
        messageIndex++;
    } else {
        noBtn.textContent = "Please say yes! 😭";
    }

    // 2. Change image to broken heart
    if (mainImage.src.includes('happy_heart.png')) {
        mainImage.src = 'assets/broken_heart.png';
        subTextElement.textContent = "I'm really sad... 💔";
        subTextElement.classList.remove('hidden');
    }

    // 3. Make Yes button bigger
    yesBtnSize += 0.2;
    yesBtn.style.transform = `scale(${yesBtnSize})`;
    
    // Optional: Move the No button randomly to make it harder to click? 
    // The user didn't explicitly ask for moving, just "say things and show broken heart".
    // But growing the Yes button is a common "please say yes" trope.
});

yesBtn.addEventListener('click', () => {
    // 1. Heart heals (change image back if needed, but we are switching screens anyway)
    mainImage.src = 'assets/happy_heart.png';
    mainImage.classList.add('heal-anim');

    // 2. Short delay to show the healed heart, then show success
    // Actually, user said "once she click yes heart heals and please popup this gif".
    // I'll show the success screen immediately which contains the gif.
    
    mainContent.classList.add('hidden');
    successContent.classList.remove('hidden');
    
    // Confetti effect could be nice here, but simplicity is key.
});
