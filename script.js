// 1. Get references to the necessary DOM elements.
const textarea = document.getElementById('my-textarea');
const currentCountEl = document.getElementById('current-count');
const maxCountEl = document.getElementById('max-count');
const counterInfoEl = document.querySelector('.counter-info'); // The container for the text

// 2. Define the character limit.
const charLimit = 280;

// 3. Set the max count display text from our constant.
// This keeps the HTML and JS in sync.
maxCountEl.textContent = charLimit;

// 4. Add an 'input' event listener to the textarea.
// This event fires every time the user types, pastes, or deletes text.
textarea.addEventListener('input', () => {
    // Get the current number of characters in the textarea.
    const currentLength = textarea.value.length;

    // Update the 'current-count' span with the new length.
    currentCountEl.textContent = currentLength;

    // --- Logic for visual feedback ---

    // Check if the character count has exceeded the limit.
    if (currentLength > charLimit) {
        // Add 'error' class and remove 'warning' class.
        counterInfoEl.classList.add('error');
        counterInfoEl.classList.remove('warning');
    } 
    // Check if the count is approaching the limit (e.g., at 90% or more).
    else if (currentLength > charLimit * 0.9) {
        // Add 'warning' class and remove 'error' class.
        counterInfoEl.classList.add('warning');
        counterInfoEl.classList.remove('error');
    } 
    // Otherwise, it's in the normal range.
    else {
        // Remove both classes to reset to the default style.
        counterInfoEl.classList.remove('warning');
        counterInfoEl.classList.remove('error');
    }
});