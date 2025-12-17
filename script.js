    // Continue from previous function...
    
    // Get current animation index or start at 0
    animationCounter = (animationCounter + 1) % animations.length;
    
    // Add the new animation class
    const newAnimation = animations[animationCounter];
    box.classList.add(newAnimation);
    
    return animationNames[animationCounter];
}

/* ============================================
   Event Listeners & Initialization
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    console.log("DOM loaded and ready!");
    
    // Part 2: JavaScript Functions Event Listeners
    
    // Calculate Sum button
    document.getElementById('calculate-sum').addEventListener('click', function() {
        const num1 = parseFloat(document.getElementById('num1').value) || 0;
        const num2 = parseFloat(document.getElementById('num2').value) || 0;
        
        // Demonstrate scope: Try to access localVar from calculateSum (will be undefined)
        // console.log(localVar); // This would cause an error - localVar is not accessible here
        
        const result = calculateSum(num1, num2);
        updateResultDisplay(`Sum of ${num1} and ${num2} = ${result}`);
        
        // Show global variable access
        console.log("Accessing global variable from event handler:", globalMessage);
    });
    
    // Calculate Product button
    document.getElementById('calculate-product').addEventListener('click', function() {
        const num1 = parseFloat(document.getElementById('num1').value) || 0;
        const num2 = parseFloat(document.getElementById('num2').value) || 1;
        
        const result = calculateProduct(num1, num2);
        updateResultDisplay(`Product of ${num1} and ${num2} = ${result}`);
    });
    
    // Calculate Power button
    document.getElementById('calculate-power').addEventListener('click', function() {
        const base = parseFloat(document.getElementById('num1').value) || 0;
        const exponent = parseFloat(document.getElementById('num2').value) || 2;
        
        const result = calculatePower(base, exponent);
        updateResultDisplay(`${base}^${exponent} = ${result}`);
    });
    
    // Generate Random button
    document.getElementById('generate-random').addEventListener('click', function() {
        const min = parseFloat(document.getElementById('num1').value) || 1;
        const max = parseFloat(document.getElementById('num2').value) || 100;
        
        const randomResult = getRandomNumber(min, max);
        updateResultDisplay(randomResult.message);
        
        // Demonstrate that we can access properties of the returned object
        console.log("Full random result object:", randomResult);
    });
    
    // Generate Color button
    document.getElementById('generate-color').addEventListener('click', function() {
        const color = generateRandomColor();
        const colorDisplay = document.getElementById('color-display');
        
        colorDisplay.style.backgroundColor = color;
        colorDisplay.textContent = color;
        colorDisplay.style.color = getContrastColor(color);
        
        updateResultDisplay(`Generated color: ${color}`, 'text-result');
    });
    
    // Helper function to determine text color based on background
    function getContrastColor(hexColor) {
        // Convert hex to RGB
        const r = parseInt(hexColor.substr(1, 2), 16);
        const g = parseInt(hexColor.substr(3, 2), 16);
        const b = parseInt(hexColor.substr(5, 2), 16);
        
        // Calculate luminance
        const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        
        return luminance > 0.5 ? '#000000' : '#FFFFFF';
    }
    
    // Text manipulation buttons
    document.getElementById('uppercase-btn').addEventListener('click', function() {
        const text = document.getElementById('text-input').value;
        const result = manipulateText(text, toUpperCase);
        document.getElementById('text-result').textContent = result;
    });
    
    document.getElementById('reverse-btn').addEventListener('click', function() {
        const text = document.getElementById('text-input').value;
        const result = manipulateText(text, reverseText);
        document.getElementById('text-result').textContent = result;
    });
    
    // Part 3: Combined CSS & JavaScript Event Listeners
    
    // Animation controller buttons
    const animatedBox = document.getElementById('animated-box');
    const currentAnimationSpan = document.getElementById('current-animation');
    const animationStatusSpan = document.getElementById('animation-status');
    
    document.getElementById('start-animation').addEventListener('click', function() {
        if (!animatedBox.classList.contains('animate')) {
            animatedBox.classList.add('animate');
            currentAnimationSpan.textContent = 'Move & Color';
            animationStatusSpan.textContent = 'Running';
            animationStatusSpan.style.color = '#00b894';
        }
    });
    
    document.getElementById('stop-animation').addEventListener('click', function() {
        // Remove all animation classes
        animatedBox.classList.remove('animate', 'spin', 'jump');
        animationStatusSpan.textContent = 'Stopped';
        animationStatusSpan.style.color = '#e17055';
    });
    
    document.getElementById('change-animation').addEventListener('click', function() {
        const newAnimation = changeBoxAnimation('animated-box');
        currentAnimationSpan.textContent = newAnimation;
        animationStatusSpan.textContent = 'Running';
        animationStatusSpan.style.color = '#00b894';
    });
    
    document.getElementById('reset-animation').addEventListener('click', function() {
        // Remove all animation classes
        animatedBox.classList.remove('animate', 'spin', 'jump');
        animationCounter = 0;
        currentAnimationSpan.textContent = 'None';
        animationStatusSpan.textContent = 'Idle';
        animationStatusSpan.style.color = '#6c5ce7';
        
        // Reset box to initial state
        animatedBox.style.transform = 'none';
        animatedBox.style.background = 'linear-gradient(135deg, #6c5ce7, #a29bfe)';
    });
    
    // Card flip interactions
    document.querySelectorAll('.flip-card').forEach(card => {
        card.addEventListener('click', function() {
            const cardId = this.id;
            const isFlipped = flipCard(cardId);
            console.log(`Card ${cardId} flipped: ${isFlipped ? 'Flipped' : 'Reset'}`);
        });
    });
    
    document.getElementById('flip-all').addEventListener('click', function() {
        const cards = document.querySelectorAll('.flip-card');
        cards.forEach(card => {
            card.classList.add('flipped');
        });
    });
    
    document.getElementById('reset-flip').addEventListener('click', function() {
        const cards = document.querySelectorAll('.flip-card');
        cards.forEach(card => {
            card.classList.remove('flipped');
        });
    });
    
    // Modal interactions
    document.getElementById('open-modal').addEventListener('click', function() {
        openModalWithAnimation('modal');
    });
    
    document.getElementById('close-modal').addEventListener('click', function() {
        closeModalWithAnimation('modal');
    });
    
    document.getElementById('modal-action').addEventListener('click', function() {
        alert('Modal action triggered! This shows JavaScript is working with the CSS animations.');
        closeModalWithAnimation('modal');
    });
    
    // Close modal when clicking outside
    document.getElementById('modal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeModalWithAnimation('modal');
        }
    });
    
    // Keyboard support for modal
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && document.getElementById('modal').classList.contains('active')) {
            closeModalWithAnimation('modal');
        }
    });
    
    // Initialize some elements
    document.getElementById('text-result').textContent = 'Results will appear here';
    
    // Demonstrate scope in console
    console.log("=== Scope Demonstration ===");
    console.log("Global variable accessible:", globalMessage);
    
    // This would cause an error - uncomment to test:
    // console.log("Trying to access localVar from calculateSum:", localVar);
    
    console.log("=== Function Demonstration ===");
    console.log("Calling calculateSum(5, 3):", calculateSum(5, 3));
    console.log("Calling calculateProduct(4, 7):", calculateProduct(4, 7));
    console.log("Calling calculatePower(3, 4):", calculatePower(3, 4));
    console.log("Calling getRandomNumber(1, 10):", getRandomNumber(1, 10));
});