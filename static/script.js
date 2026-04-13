const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');
const voiceBtn = document.getElementById('voiceBtn');
const chatContainer = document.getElementById('chatContainer');
const newChatBtn = document.getElementById('newChatBtn');
const clearHistoryBtn = document.getElementById('clearHistoryBtn');
const sidebarToggle = document.getElementById('sidebarToggle');
const sidebar = document.getElementById('sidebar');

// Chat history management
let currentChatId = null;
let chats = JSON.parse(localStorage.getItem('sentimentChats')) || [];

// Speech Recognition Setup
let recognition;
let isListening = false;

if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
        isListening = true;
        voiceBtn.classList.add('listening');
        voiceBtn.textContent = '🔴';
    };

    recognition.onend = () => {
        isListening = false;
        voiceBtn.classList.remove('listening');
        voiceBtn.textContent = '🎤';
    };

    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        messageInput.value = transcript;
        messageInput.focus();
    };

    recognition.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        isListening = false;
        voiceBtn.classList.remove('listening');
        voiceBtn.textContent = '🎤';
        
        if (event.error === 'not-allowed') {
            alert('Microphone access denied. Please allow microphone access in your browser settings.');
        }
    };
} else {
    voiceBtn.style.display = 'none';
    console.log('Speech recognition not supported');
}

// Voice button click handler
voiceBtn.addEventListener('click', () => {
    if (!recognition) {
        alert('Speech recognition is not supported in your browser.');
        return;
    }

    if (isListening) {
        recognition.stop();
    } else {
        recognition.start();
    }
});

// Initialize
function init() {
    loadChatHistory();
    if (chats.length > 0) {
        loadChat(chats[0].id);
    }
}

// Create new chat
function createNewChat() {
    const chatId = Date.now().toString();
    currentChatId = chatId;
    
    const newChat = {
        id: chatId,
        title: 'New Chat',
        messages: [],
        timestamp: Date.now()
    };
    
    chats.unshift(newChat);
    saveChatHistory();
    clearChatContainer();
    loadChatHistory();
}

// Load chat
function loadChat(chatId) {
    currentChatId = chatId;
    const chat = chats.find(c => c.id === chatId);
    
    if (!chat) return;
    
    clearChatContainer();
    
    chat.messages.forEach(msg => {
        addMessage(msg.text, msg.sender, msg.isSentiment);
    });
    
    // Update active state in sidebar
    document.querySelectorAll('.history-item').forEach(item => {
        item.classList.remove('active');
        if (item.dataset.chatId === chatId) {
            item.classList.add('active');
        }
    });
}

// Save message to current chat
function saveMessage(text, sender, isSentiment = false) {
    if (!currentChatId) {
        createNewChat();
    }
    
    const chat = chats.find(c => c.id === currentChatId);
    if (!chat) return;
    
    chat.messages.push({ text, sender, isSentiment, timestamp: Date.now() });
    
    // Update chat title with first user message
    if (sender === 'user' && chat.messages.filter(m => m.sender === 'user').length === 1) {
        chat.title = text.substring(0, 30) + (text.length > 30 ? '...' : '');
    }
    
    chat.timestamp = Date.now();
    saveChatHistory();
    loadChatHistory();
}

// Save chat history to localStorage
function saveChatHistory() {
    localStorage.setItem('sentimentChats', JSON.stringify(chats));
}

// Load chat history to sidebar
function loadChatHistory() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const weekAgo = new Date(today);
    weekAgo.setDate(weekAgo.getDate() - 7);
    
    const todayChats = document.getElementById('todayChats');
    const weekChats = document.getElementById('weekChats');
    const olderChats = document.getElementById('olderChats');
    
    todayChats.innerHTML = '';
    weekChats.innerHTML = '';
    olderChats.innerHTML = '';
    
    chats.forEach(chat => {
        const chatDate = new Date(chat.timestamp);
        chatDate.setHours(0, 0, 0, 0);
        
        const historyItem = createHistoryItem(chat);
        
        if (chatDate.getTime() === today.getTime()) {
            todayChats.appendChild(historyItem);
        } else if (chatDate >= weekAgo) {
            weekChats.appendChild(historyItem);
        } else {
            olderChats.appendChild(historyItem);
        }
    });
}

// Create history item element
function createHistoryItem(chat) {
    const item = document.createElement('div');
    item.className = 'history-item';
    item.dataset.chatId = chat.id;
    if (chat.id === currentChatId) {
        item.classList.add('active');
    }
    
    item.innerHTML = `
        <span class="icon">💬</span>
        <span class="title">${chat.title}</span>
        <button class="delete-btn" onclick="deleteChat('${chat.id}', event)">✕</button>
    `;
    
    item.addEventListener('click', () => loadChat(chat.id));
    
    return item;
}

// Delete chat
function deleteChat(chatId, event) {
    event.stopPropagation();
    
    chats = chats.filter(c => c.id !== chatId);
    saveChatHistory();
    
    if (currentChatId === chatId) {
        if (chats.length > 0) {
            loadChat(chats[0].id);
        } else {
            createNewChat();
        }
    }
    
    loadChatHistory();
}

// Clear all history
function clearAllHistory() {
    if (confirm('Are you sure you want to clear all chat history?')) {
        chats = [];
        saveChatHistory();
        createNewChat();
        loadChatHistory();
    }
}

// Clear chat container
function clearChatContainer() {
    chatContainer.innerHTML = '';
}

// Send message function
async function sendMessage() {
    const text = messageInput.value.trim();
    
    if (!text) return;

    // Add user message to chat
    addMessage(text, 'user');
    saveMessage(text, 'user');
    
    // Clear input
    messageInput.value = '';
    messageInput.style.height = 'auto';
    
    // Disable send button
    sendBtn.disabled = true;

    try {
        // Send to backend
        const response = await fetch('/analyze', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ text: text })
        });

        const data = await response.json();
        
        if (response.ok) {
            // Add bot response
            addMessage(data.sentiment, 'bot', true);
            saveMessage(data.sentiment, 'bot', true);
        } else {
            addMessage('Error: ' + (data.error || 'Something went wrong'), 'bot');
            saveMessage('Error: ' + (data.error || 'Something went wrong'), 'bot');
        }
    } catch (error) {
        console.error('Error:', error);
        addMessage('Error: Could not connect to server', 'bot');
        saveMessage('Error: Could not connect to server', 'bot');
    } finally {
        sendBtn.disabled = false;
        messageInput.focus();
    }
}

// Add message to chat
function addMessage(text, sender, isSentiment = false) {
    // Remove welcome message if it exists
    const welcomeMsg = chatContainer.querySelector('.welcome-message');
    if (welcomeMsg) {
        welcomeMsg.remove();
    }

    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = sender === 'user' ? '👤' : '🤖';
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    
    if (isSentiment) {
        contentDiv.innerHTML = `<div class="sentiment-result">${text}</div>`;
    } else {
        contentDiv.textContent = text;
    }
    
    messageDiv.appendChild(avatar);
    messageDiv.appendChild(contentDiv);
    chatContainer.appendChild(messageDiv);
    
    // Scroll to bottom
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

// Event Listeners
sendBtn.addEventListener('click', sendMessage);

messageInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
    }
});

messageInput.addEventListener('input', function() {
    this.style.height = 'auto';
    this.style.height = Math.min(this.scrollHeight, 200) + 'px';
});

newChatBtn.addEventListener('click', createNewChat);
clearHistoryBtn.addEventListener('click', clearAllHistory);

sidebarToggle.addEventListener('click', () => {
    sidebar.classList.toggle('open');
});

// Initialize app
init();
messageInput.focus();
