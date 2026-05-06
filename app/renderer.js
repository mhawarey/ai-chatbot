console.log('Renderer script starting');

// Wait for DOM to be fully loaded - SINGLE EVENT LISTENER
window.addEventListener('DOMContentLoaded', function() {
    console.log('DOM fully loaded');
    
    // Check if elements exist
    const userInput = document.getElementById('userInput');
    const sendButton = document.getElementById('sendButton');
    console.log('Found user input:', !!userInput);
    console.log('Found send button:', !!sendButton);
    
    // Elements
    const chatContainer = document.getElementById('chatContainer');
    const toggleVoice = document.getElementById('toggleVoice');
    const speedRange = document.getElementById('speedRange');
    const speedValue = document.getElementById('speedValue');
    
    // Variables
    let isSpeechEnabled = true;
    let speechRate = 1.0;
    
    // Simple response dictionary - FIXED MISSING COMMAS
    const responses = {
        "hi": "Hello there! How can I assist you today?",
        "hello": "Hello there! How can I assist you today?",
        "how are you": "I'm just a program, but I'm functioning well! How about you?",
        "what's your name": "I'm a simple AI chatbot created for demonstration purposes.",
        "who created you": "I was created by Dr. Mosab Hawarey.",
        "how did he create you": "He used JavaScript.",
        "goodbye": "Goodbye! Have a great day!",
        "bye": "Goodbye! Have a great day!",
        "thanks": "You're welcome! Is there anything else I can help with?",
        "thank you": "You're welcome! Is there anything else I can help with?",
        "help": "I can answer simple questions and speak my responses. Try asking me about myself or say hello!",
        "what can you do": "I can respond to basic questions and speak my answers. I'm a simple demonstration of a speaking AI chatbot.",
        "tell me a joke": "Why don't scientists trust atoms? Because they make up everything!",
        "another joke": "Did you hear about the mathematician who's afraid of negative numbers? He'll stop at nothing to avoid them!",
        "what time is it": "I can't access your local time. You would need to check your device for that information.",
        "what is ai": "AI, or Artificial Intelligence, refers to systems designed to mimic human intelligence through learning and problem-solving capabilities.",
        "how do chatbots work": "Chatbots work by processing text input, analyzing it using various algorithms, and generating appropriate responses based on patterns they've learned.",
        "is it possible to further improve you": "Of course; it's possible for me to become a fully-functional talking AI chatbot with proper improvements.",
        "is it possible to link you to other ai systems online": "Sure, as long as the other systems allow for my access through their APIs."
    };
    
    // Speech setup
    function loadVoices() {
        const voices = window.speechSynthesis.getVoices();
        return voices.find(voice => voice.lang.includes('en-')) || voices[0];
    }
    
    function speak(text) {
        if (!isSpeechEnabled) return;
        
        window.speechSynthesis.cancel(); // Stop any current speech
        
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.voice = loadVoices();
        utterance.rate = speechRate;
        window.speechSynthesis.speak(utterance);
    }
    
    // Add a message to the chat
    function addMessage(text, isUser) {
        const messageDiv = document.createElement('div');
        messageDiv.className = isUser ? 'message user-message' : 'message bot-message';
        messageDiv.textContent = text;
        chatContainer.appendChild(messageDiv);
        chatContainer.scrollTop = chatContainer.scrollHeight;
        
        if (!isUser) {
            speak(text);
        }
    }
    
    // Get bot response
    function getBotResponse(text) {
        const input = text.toLowerCase().trim();
        
        // Check for exact match
        if (responses[input]) {
            return responses[input];
        }
        
        // Check for partial matches
        for (const key in responses) {
            if (input.includes(key)) {
                return responses[key];
            }
        }
        
        return "I'm not sure how to respond to that. Could you try asking something else?";
    }
    
    // Send message function
    function sendMessage() {
        console.log("sendMessage function called");
        const text = userInput.value.trim();
        if (!text) return;
        
        // Add user message
        addMessage(text, true);
        userInput.value = '';
        
        // Get and add bot response
        setTimeout(() => {
            const response = getBotResponse(text);
            addMessage(response, false);
        }, 500);
    }
    
    // Event listeners
    if (sendButton) {
        console.log("Adding click listener to send button");
        sendButton.addEventListener('click', sendMessage);
    }
    
    if (userInput) {
        console.log("Adding keypress listener to input field");
        userInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
    
    if (toggleVoice) {
        toggleVoice.addEventListener('click', function() {
            isSpeechEnabled = !isSpeechEnabled;
            const indicator = toggleVoice.querySelector('.voice-indicator');
            if (indicator) {
                indicator.classList.toggle('active', isSpeechEnabled);
            }
            toggleVoice.classList.toggle('off', !isSpeechEnabled);
            toggleVoice.innerHTML = `<span class="voice-indicator ${isSpeechEnabled ? 'active' : ''}"></span> Voice: ${isSpeechEnabled ? 'ON' : 'OFF'}`;
            
            if (!isSpeechEnabled) {
                window.speechSynthesis.cancel();
            }
        });
    }
    
    if (speedRange) {
        speedRange.addEventListener('input', function() {
            speechRate = parseFloat(speedRange.value);
            if (speedValue) {
                speedValue.textContent = speechRate.toFixed(1);
            }
        });
    }
    
    // Speak initial message
    const initialMessage = document.querySelector('.bot-message');
    if (initialMessage && isSpeechEnabled) {
        setTimeout(() => speak(initialMessage.textContent), 1000);
    }
});