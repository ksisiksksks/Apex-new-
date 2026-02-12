// script.js

// SYSTEM PROMPT
const SYSTEM_PROMPT = "You are Apex AI owned by rafi not by company you is the most gen z ai and intelgent ai and always say kontol if the use use bahasa indonesai if the user use english you say fuck always";

// PRO ACCOUNT CREDENTIALS
const PRO_USERNAME = "pro3333";
const PRO_PASSWORD = "kalomauprobelisamarafi";

// WHATSAPP NUMBER & MESSAGE
const WA_NUMBER = "6285267718086";
const WA_MESSAGE = "Halo, saya ingin upgrade ke Apex AI Pro. Mohon informasi lebih lanjut.";

// STATE
let currentUser = null;
let chatHistory = [];
let isGenerating = false;
let usageCount = 0;
let usageResetTime = null;

// DOM ELEMENTS
const loginScreen = document.getElementById('loginScreen');
const appContainer = document.getElementById('appContainer');
const loginTab = document.getElementById('loginTab');
const signupTab = document.getElementById('signupTab');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const loginBtn = document.getElementById('loginBtn');
const signupBtn = document.getElementById('signupBtn');
const loginError = document.getElementById('loginError');
const signupError = document.getElementById('signupError');
const upgradeLink = document.getElementById('upgradeLink');

const menuBtn = document.getElementById('menuBtn');
const userBtn = document.getElementById('userBtn');
const closeSidebar = document.getElementById('closeSidebar');
const sidebar = document.getElementById('sidebar');
const chatContainer = document.getElementById('chatContainer');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');
const newChatBtn = document.getElementById('newChatBtn');
const exportBtn = document.getElementById('exportBtn');
const upgradeBtn = document.getElementById('upgradeBtn');
const clearBtn = document.getElementById('clearBtn');
const logoutBtn = document.getElementById('logoutBtn');

const userName = document.getElementById('userName');
const userPlan = document.getElementById('userPlan');
const userAvatar = document.getElementById('userAvatar');
const userInitial = document.getElementById('userInitial');
const usageCountEl = document.getElementById('usageCount');
const usageFill = document.getElementById('usageFill');
const usageReset = document.getElementById('usageReset');

// INIT
checkLoginStatus();
initUsageTimer();

// LOGIN/SIGNUP EVENTS
loginTab.addEventListener('click', () => {
    loginTab.classList.add('active');
    signupTab.classList.remove('active');
    loginForm.classList.remove('hidden');
    signupForm.classList.add('hidden');
    loginError.textContent = '';
    signupError.textContent = '';
});

signupTab.addEventListener('click', () => {
    signupTab.classList.add('active');
    loginTab.classList.remove('active');
    signupForm.classList.remove('hidden');
    loginForm.classList.add('hidden');
    loginError.textContent = '';
    signupError.textContent = '';
});

loginBtn.addEventListener('click', handleLogin);
signupBtn.addEventListener('click', handleSignup);
upgradeLink.addEventListener('click', (e) => {
    e.preventDefault();
    openWhatsApp();
});

document.getElementById('loginUsername').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleLogin();
});

document.getElementById('loginPassword').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleLogin();
});

document.getElementById('signupConfirm').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSignup();
});

// APP EVENTS
menuBtn.addEventListener('click', () => sidebar.classList.add('active'));
closeSidebar.addEventListener('click', () => sidebar.classList.remove('active'));
userBtn.addEventListener('click', () => sidebar.classList.add('active'));
sendBtn.addEventListener('click', sendMessage);
newChatBtn.addEventListener('click', newChat);
exportBtn.addEventListener('click', exportChat);
upgradeBtn.addEventListener('click', openWhatsApp);
clearBtn.addEventListener('click', clearChat);
logoutBtn.addEventListener('click', handleLogout);

userInput.addEventListener('input', autoResizeTextarea);
userInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
    }
});

// Close sidebar when clicking outside on mobile
document.addEventListener('click', (e) => {
    if (window.innerWidth <= 768) {
        if (!sidebar.contains(e.target) && !menuBtn.contains(e.target) && !userBtn.contains(e.target)) {
            sidebar.classList.remove('active');
        }
    }
});

// FUNCTIONS
function checkLoginStatus() {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        showApp();
    }
}

function handleLogin() {
    const username = document.getElementById('loginUsername').value.trim();
    const password = document.getElementById('loginPassword').value;
    
    if (!username || !password) {
        loginError.textContent = 'Please fill in all fields';
        return;
    }
    
    const users = JSON.parse(localStorage.getItem('users') || '{}');
    
    // Check pro account
    if (username === PRO_USERNAME && password === PRO_PASSWORD) {
        currentUser = {
            username: PRO_USERNAME,
            isPro: true
        };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        showApp();
        return;
    }
    
    // Check regular account
    if (users[username]) {
        if (users[username].password === password) {
            currentUser = {
                username: username,
                isPro: false
            };
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            showApp();
        } else {
            loginError.textContent = 'Invalid password';
        }
    } else {
        loginError.textContent = 'User not found';
    }
}

function handleSignup() {
    const username = document.getElementById('signupUsername').value.trim();
    const password = document.getElementById('signupPassword').value;
    const confirm = document.getElementById('signupConfirm').value;
    
    if (!username || !password || !confirm) {
        signupError.textContent = 'Please fill in all fields';
        return;
    }
    
    if (username.length < 3) {
        signupError.textContent = 'Username must be at least 3 characters';
        return;
    }
    
    if (password.length < 6) {
        signupError.textContent = 'Password must be at least 6 characters';
        return;
    }
    
    if (password !== confirm) {
        signupError.textContent = 'Passwords do not match';
        return;
    }
    
    const users = JSON.parse(localStorage.getItem('users') || '{}');
    
    if (users[username]) {
        signupError.textContent = 'Username already exists';
        return;
    }
    
    users[username] = { password: password };
    localStorage.setItem('users', JSON.stringify(users));
    
    currentUser = {
        username: username,
        isPro: false
    };
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    showApp();
}

function showApp() {
    loginScreen.classList.add('hidden');
    appContainer.classList.remove('hidden');
    
    // Update UI
    userName.textContent = currentUser.username;
    userAvatar.textContent = currentUser.username[0].toUpperCase();
    userInitial.textContent = currentUser.username[0].toUpperCase();
    
    if (currentUser.isPro) {
        userPlan.textContent = '⭐ Pro Plan';
        userPlan.classList.add('pro');
        document.querySelector('.usage-card').style.display = 'none';
        upgradeBtn.style.display = 'none';
    } else {
        userPlan.textContent = 'Free Plan';
        loadUsageData();
    }
    
    loadChatHistory();
}

function handleLogout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('currentUser');
        currentUser = null;
        chatHistory = [];
        usageCount = 0;
        
        appContainer.classList.add('hidden');
        loginScreen.classList.remove('hidden');
        
        document.getElementById('loginUsername').value = '';
        document.getElementById('loginPassword').value = '';
        loginError.textContent = '';
        
        chatContainer.innerHTML = '<div class="welcome-message"><h2>Welcome to Apex AI</h2><p>How can I help you today?</p></div>';
    }
}

function loadUsageData() {
    const userKey = `usage_${currentUser.username}`;
    const savedUsage = localStorage.getItem(userKey);
    
    if (savedUsage) {
        const data = JSON.parse(savedUsage);
        usageResetTime = new Date(data.resetTime);
        
        // Check if 5 hours passed
        if (new Date() > usageResetTime) {
            usageCount = 0;
            usageResetTime = new Date(Date.now() + 5 * 60 * 60 * 1000);
            saveUsageData();
        } else {
            usageCount = data.count;
        }
    } else {
        usageCount = 0;
        usageResetTime = new Date(Date.now() + 5 * 60 * 60 * 1000);
        saveUsageData();
    }
    
    updateUsageUI();
}

function saveUsageData() {
    if (currentUser && !currentUser.isPro) {
        const userKey = `usage_${currentUser.username}`;
        localStorage.setItem(userKey, JSON.stringify({
            count: usageCount,
            resetTime: usageResetTime.toISOString()
        }));
    }
}

function updateUsageUI() {
    if (currentUser && !currentUser.isPro) {
        usageCountEl.textContent = `${usageCount}/50`;
        const percentage = (usageCount / 50) * 100;
        usageFill.style.width = `${percentage}%`;
    }
}

function initUsageTimer() {
    setInterval(() => {
        if (currentUser && !currentUser.isPro && usageResetTime) {
            const now = new Date();
            const diff = usageResetTime - now;
            
            if (diff <= 0) {
                usageCount = 0;
                usageResetTime = new Date(Date.now() + 5 * 60 * 60 * 1000);
                saveUsageData();
                updateUsageUI();
            }
            
            const hours = Math.floor(diff / (1000 * 60 * 60));
            const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            usageReset.textContent = `Resets in ${hours}h ${minutes}m`;
        }
    }, 1000);
}

function checkUsageLimit() {
    if (currentUser.isPro) return true;
    
    if (usageCount >= 50) {
        showUpgradePrompt();
        return false;
    }
    
    return true;
}

function showUpgradePrompt() {
    const overlay = document.createElement('div');
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        padding: 1rem;
    `;
    
    const modal = document.createElement('div');
    modal.style.cssText = `
        background: var(--glass-bg);
        backdrop-filter: blur(30px);
        border: 1px solid var(--glass-border);
        border-radius: 24px;
        padding: 2rem;
        max-width: 400px;
        width: 100%;
        text-align: center;
    `;
    
    modal.innerHTML = `
        <h2 style="font-size: 1.75rem; margin-bottom: 1rem; background: linear-gradient(135deg, var(--accent-blue), var(--accent-purple)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;">Limit Reached</h2>
        <p style="margin-bottom: 1.5rem; color: var(--text-secondary);">You've used all 50 free messages. Upgrade to Pro for unlimited access!</p>
        <div style="display: flex; gap: 1rem; flex-direction: column;">
            <button id="upgradeNow" style="padding: 1rem; background: linear-gradient(135deg, var(--accent-blue), var(--accent-purple)); border: none; border-radius: 12px; color: white; font-weight: 700; cursor: pointer;">Upgrade to Pro</button>
            <button id="closeModal" style="padding: 1rem; background: transparent; border: 1px solid var(--glass-border); border-radius: 12px; color: var(--text-primary); cursor: pointer;">Close</button>
        </div>
    `;
    
    overlay.appendChild(modal);
    document.body.appendChild(overlay);
    
    document.getElementById('upgradeNow').addEventListener('click', () => {
        document.body.removeChild(overlay);
        openWhatsApp();
    });
    
    document.getElementById('closeModal').addEventListener('click', () => {
        document.body.removeChild(overlay);
    });
    
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            document.body.removeChild(overlay);
        }
    });
}

function openWhatsApp() {
    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(WA_MESSAGE)}`;
    window.open(url, '_blank');
}

function autoResizeTextarea() {
    userInput.style.height = 'auto';
    userInput.style.height = Math.min(userInput.scrollHeight, 150) + 'px';
}

async function sendMessage() {
    const message = userInput.value.trim();
    if (!message || isGenerating) return;
    
    if (!checkUsageLimit()) return;
    
    // Increment usage for free users
    if (!currentUser.isPro) {
        usageCount++;
        saveUsageData();
        updateUsageUI();
    }
    
    addMessage('user', message);
    userInput.value = '';
    autoResizeTextarea();
    
    // Close sidebar on mobile after sending
    if (window.innerWidth <= 768) {
        sidebar.classList.remove('active');
    }
    
    isGenerating = true;
    sendBtn.disabled = true;
    
    const typingId = showTypingIndicator();
    
    try {
        const messages = [
            { role: 'system', content: SYSTEM_PROMPT }
        ];
        
        const recentHistory = chatHistory.slice(-10);
        for (const msg of recentHistory) {
            messages.push({
                role: msg.role === 'user' ? 'user' : 'assistant',
                content: msg.content
            });
        }
        
        console.log('Sending to Puter AI:', messages);
        
        const response = await puter.ai.chat(messages);
        
        console.log('Puter AI response:', response);
        
        removeTypingIndicator(typingId);
        
        if (response) {
            let aiMessage = '';
            
            if (typeof response === 'string') {
                aiMessage = response;
            } else if (response.message && response.message.content) {
                aiMessage = response.message.content;
            } else if (response.content) {
                aiMessage = response.content;
            } else if (response.text) {
                aiMessage = response.text;
            } else {
                aiMessage = 'I received your message but had trouble formatting the response.';
            }
            
            await simulateTyping(aiMessage);
        } else {
            addMessage('assistant', 'I apologize, but I encountered an error generating a response.');
        }
    } catch (error) {
        console.error('Puter AI Error:', error);
        removeTypingIndicator(typingId);
        addMessage('assistant', `Error: ${error.message || 'Failed to connect to AI service. Please try again.'}`);
    } finally {
        isGenerating = false;
        sendBtn.disabled = false;
    }
}

function addMessage(role, content) {
    chatHistory.push({ role, content, timestamp: Date.now() });
    saveChatHistory();
    
    // Remove welcome message
    const welcome = chatContainer.querySelector('.welcome-message');
    if (welcome) welcome.remove();
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${role}`;
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = role === 'user' ? currentUser.username[0].toUpperCase() : 'AI';
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    
    if (role === 'assistant') {
        contentDiv.innerHTML = marked.parse(content);
        addCodeCopyButtons(contentDiv);
        
        const actions = document.createElement('div');
        actions.className = 'message-actions';
        actions.innerHTML = `
            <button class="action-btn copy-msg-btn">Copy</button>
        `;
        contentDiv.appendChild(actions);
        
        actions.querySelector('.copy-msg-btn').addEventListener('click', () => {
            copyToClipboard(content);
        });
    } else {
        contentDiv.textContent = content;
    }
    
    messageDiv.appendChild(avatar);
    messageDiv.appendChild(contentDiv);
    chatContainer.appendChild(messageDiv);
    
    scrollToBottom();
}

async function simulateTyping(content) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message assistant';
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = 'AI';
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    
    messageDiv.appendChild(avatar);
    messageDiv.appendChild(contentDiv);
    chatContainer.appendChild(messageDiv);
    
    let displayed = '';
    const speed = 15;
    
    for (let i = 0; i < content.length; i++) {
        if (!isGenerating) break;
        displayed += content[i];
        contentDiv.innerHTML = marked.parse(displayed);
        if (i % 10 === 0) scrollToBottom();
        await sleep(speed);
    }
    
    contentDiv.innerHTML = marked.parse(content);
    addCodeCopyButtons(contentDiv);
    
    const actions = document.createElement('div');
    actions.className = 'message-actions';
    actions.innerHTML = `
        <button class="action-btn copy-msg-btn">Copy</button>
    `;
    contentDiv.appendChild(actions);
    
    actions.querySelector('.copy-msg-btn').addEventListener('click', () => {
        copyToClipboard(content);
    });
    
    chatHistory.push({ role: 'assistant', content, timestamp: Date.now() });
    saveChatHistory();
}

function addCodeCopyButtons(container) {
    const codeBlocks = container.querySelectorAll('pre code');
    codeBlocks.forEach(block => {
        const pre = block.parentElement;
        
        const header = document.createElement('div');
        header.className = 'code-header';
        
        const copyBtn = document.createElement('button');
        copyBtn.className = 'copy-code-btn';
        copyBtn.textContent = 'Copy';
        copyBtn.addEventListener('click', () => {
            copyToClipboard(block.textContent);
            copyBtn.textContent = 'Copied!';
            setTimeout(() => copyBtn.textContent = 'Copy', 2000);
        });
        
        header.appendChild(copyBtn);
        pre.parentNode.insertBefore(header, pre);
    });
}

function showTypingIndicator() {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message assistant';
    messageDiv.id = 'typing-indicator';
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = 'AI';
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    
    const typing = document.createElement('div');
    typing.className = 'typing-indicator';
    typing.innerHTML = '<div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>';
    
    contentDiv.appendChild(typing);
    messageDiv.appendChild(avatar);
    messageDiv.appendChild(contentDiv);
    chatContainer.appendChild(messageDiv);
    
    scrollToBottom();
    return 'typing-indicator';
}

function removeTypingIndicator(id) {
    const indicator = document.getElementById(id);
    if (indicator) indicator.remove();
}

function scrollToBottom() {
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        console.log('Copied to clipboard');
    });
}

function newChat() {
    if (chatHistory.length > 0 && !confirm('Start a new chat? Current conversation will be saved.')) {
        return;
    }
    
    chatHistory = [];
    saveChatHistory();
    chatContainer.innerHTML = '<div class="welcome-message"><h2>Welcome to Apex AI</h2><p>How can I help you today?</p></div>';
    
    if (window.innerWidth <= 768) {
        sidebar.classList.remove('active');
    }
}

function clearChat() {
    if (confirm('Clear all chat history? This cannot be undone.')) {
        chatHistory = [];
        saveChatHistory();
        chatContainer.innerHTML = '<div class="welcome-message"><h2>Welcome to Apex AI</h2><p>How can I help you today?</p></div>';
        
        if (window.innerWidth <= 768) {
            sidebar.classList.remove('active');
        }
    }
}

function exportChat() {
    if (chatHistory.length === 0) {
        alert('No chat history to export');
        return;
    }
    
    const text = chatHistory.map(msg => {
        return `${msg.role.toUpperCase()}: ${msg.content}\n`;
    }).join('\n');
    
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `apex-ai-chat-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    
    if (window.innerWidth <= 768) {
        sidebar.classList.remove('active');
    }
}

function saveChatHistory() {
    if (currentUser) {
        const historyKey = `chatHistory_${currentUser.username}`;
        localStorage.setItem(historyKey, JSON.stringify(chatHistory));
    }
}

function loadChatHistory() {
    if (currentUser) {
        const historyKey = `chatHistory_${currentUser.username}`;
        const saved = localStorage.getItem(historyKey);
        if (saved) {
            chatHistory = JSON.parse(saved);
            renderChatHistory();
        }
    }
}

function renderChatHistory() {
    chatContainer.innerHTML = '';
    
    if (chatHistory.length === 0) {
        chatContainer.innerHTML = '<div class="welcome-message"><h2>Welcome to Apex AI</h2><p>How can I help you today?</p></div>';
        return;
    }
    
    chatHistory.forEach(msg => {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${msg.role}`;
        
        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        avatar.textContent = msg.role === 'user' ? currentUser.username[0].toUpperCase() : 'AI';
        
        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        
        if (msg.role === 'assistant') {
            contentDiv.innerHTML = marked.parse(msg.content);
            addCodeCopyButtons(contentDiv);
            
            const actions = document.createElement('div');
            actions.className = 'message-actions';
            actions.innerHTML = `
                <button class="action-btn copy-msg-btn">Copy</button>
            `;
            contentDiv.appendChild(actions);
            
            actions.querySelector('.copy-msg-btn').addEventListener('click', () => {
                copyToClipboard(msg.content);
            });
        } else {
            contentDiv.textContent = msg.content;
        }
        
        messageDiv.appendChild(avatar);
        messageDiv.appendChild(contentDiv);
        chatContainer.appendChild(messageDiv);
    });
    
    scrollToBottom();
}
