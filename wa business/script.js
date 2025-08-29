document.addEventListener('DOMContentLoaded', () => {
    const chatList = document.querySelector('.chat-list');
    const messageContainer = document.getElementById('message-container');
    const messageInput = document.getElementById('message-text');
    const sendButton = document.getElementById('send-button');
    const currentChatName = document.getElementById('current-chat-name');

    let activeChat = null; 

    const chats = [
        { id: 'user1', name: 'Thoiba', messages: [] },
        { id: 'user2', name: 'Arun', messages: [] },
        { id: 'user3', name: 'Deepak', messages: [] },
        { id: 'user4', name: 'Sanathoi', message: [] },
        { id: 'user5', name: 'Kanta', message: [] },
        { id: 'user6', name: 'Anand', message: [] },
        { id: 'user7', name: 'Bikash', message: [] },
        { id: 'user8', name: 'Langlen', message: [] }
    ];

    
    function renderChatList() {
        chatList.innerHTML = '';
        chats.forEach(chat => {
            const chatItem = document.createElement('div');
            chatItem.classList.add('chat-item');
            if (activeChat && activeChat.id === chat.id) {
                chatItem.classList.add('active');
            }
            chatItem.textContent = chat.name;
            chatItem.dataset.chatId = chat.id;
            chatItem.addEventListener('click', () => selectChat(chat));
            chatList.appendChild(chatItem);
        });
    }

    
    function selectChat(chat) {
        if (activeChat) {
            const prevActiveItem = document.querySelector(`.chat-item[data-chat-id="${activeChat.id}"]`);
            if (prevActiveItem) prevActiveItem.classList.remove('active');
        }
        activeChat = chat;
        currentChatName.textContent = chat.name;
        renderChatList(); 
        renderMessages();
    }

    
    function renderMessages() {
        messageContainer.innerHTML = '';
        if (activeChat) {
            activeChat.messages.forEach(msg => {
                const messageDiv = document.createElement('div');
                messageDiv.classList.add('message', msg.type);
                messageDiv.textContent = msg.text;
                messageContainer.appendChild(messageDiv);
            });
            messageContainer.scrollTop = messageContainer.scrollHeight;
        }
    }

    
    sendButton.addEventListener('click', () => {
        const text = messageInput.value.trim();
        if (text && activeChat) {
            activeChat.messages.push({ text: text, type: 'sent' });
            messageInput.value = '';
            renderMessages();
        }
    });

    renderChatList();
    if (chats.length > 0) {
        selectChat(chats[0]); 
    }
});