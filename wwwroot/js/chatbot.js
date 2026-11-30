// ==========================================================
// SmartCampusAI Chatbot
// Conversation Management + UI Controller
// ==========================================================

document.addEventListener("DOMContentLoaded", function () {

    // ======================================================
    // DOM ELEMENTS
    // ======================================================

    const chatButton = document.getElementById("chatButton");
    const chatWindow = document.getElementById("chatWindow");
    const ADMIN_PAGE_PATH = /\/account\/(admindashboard|manageusers|managecourses|managefaqs|analytics|adminprofile|adminsettings)(\/|$)/i;
    const CHAT_SCOPE = ADMIN_PAGE_PATH.test(window.location.pathname)
        || chatWindow?.dataset.chatScope === "admin"
        ? "admin"
        : "student";

    const closeChat = document.getElementById("closeChat");
    const minimizeChat = document.getElementById("minimizeChat");

    const sendBtn = document.getElementById("sendBtn");
    const input = document.getElementById("messageInput");

    const chatBody = document.getElementById("chatBody");
    const chatFooter = document.getElementById("chatFooter");

    const clearChat = document.getElementById("clearChat");

    const menuButton = document.getElementById("menuButton");
    const chatSidebar = document.getElementById("chatSidebar");
    const closeSidebar = document.getElementById("closeSidebar");
    const sidebarOverlay = document.getElementById("sidebarOverlay");

    const newChatBtn = document.getElementById("newChatBtn");

    const conversationList =
        document.getElementById("conversationList");

    const searchConversation =
        document.getElementById("searchConversation");


    // ======================================================
    // LOCAL STORAGE KEYS
    // ======================================================

    const CONVERSATIONS_KEY = CHAT_SCOPE === "admin"
        ? "smartCampusAdminConversations_v4"
        : "smartCampusConversations";

    const ACTIVE_CONVERSATION_KEY = CHAT_SCOPE === "admin"
        ? "smartCampusAdminActiveConversation_v4"
        : "smartCampusActiveConversation";

    const OLD_CHAT_KEY = CHAT_SCOPE === "admin"
        ? "smartCampusAdminChat_v4"
        : "smartCampusChat";


    // ======================================================
    // STATE
    // ======================================================

    let conversations = [];

    let activeConversationId = null;

    let isSending = false;


    // ======================================================
    // DEFAULT CHAT HTML
    // ======================================================

    function getWelcomeHTML() {

    if (CHAT_SCOPE === "admin") {
        return `
            <div class="welcome-card">
                <div class="welcome-icon">🎓</div>
                <h2>Welcome, campus team</h2>
                <p>Your admin assistant for users, courses, FAQs and campus analytics.</p>
            </div>
            <section id="chatSuggestions">
                <button class="suggestion-btn"><i class="bi bi-people"></i> Users</button>
                <button class="suggestion-btn"><i class="bi bi-book"></i> Courses</button>
                <button class="suggestion-btn"><i class="bi bi-question-circle"></i> FAQs</button>
                <button class="suggestion-btn"><i class="bi bi-bar-chart"></i> Analytics</button>
                <button class="suggestion-btn"><i class="bi bi-chat-dots"></i> Chat activity</button>
                <button class="suggestion-btn"><i class="bi bi-info-circle"></i> Help</button>
            </section>
            <div id="typingMessage" class="bot-message typing-message d-none">
                <div class="message-avatar">🤖</div>
                <div class="message-content"><div class="bubble typing-bubble"><span></span><span></span><span></span></div></div>
            </div>`;
    }

    return `

        <div class="welcome-card">

            <div class="welcome-icon">
                🎓
            </div>

            <h2>
                Welcome to SmartCampus AI
            </h2>

            <p>

                Your intelligent campus assistant.

                Ask me anything about admissions,
                placements, attendance,
                timetable, fees or courses.

            </p>

        </div>


        <section id="chatSuggestions">

            <button class="suggestion-btn">

                <i class="bi bi-book"></i>

                Courses

            </button>


            <button class="suggestion-btn">

                <i class="bi bi-calendar-week"></i>

                Timetable

            </button>


            <button class="suggestion-btn">

                <i class="bi bi-person-check"></i>

                Attendance

            </button>


            <button class="suggestion-btn">

                <i class="bi bi-mortarboard"></i>

                Placements

            </button>


            <button class="suggestion-btn">

                <i class="bi bi-credit-card"></i>

                Fees

            </button>


            <button class="suggestion-btn">

                <i class="bi bi-question-circle"></i>

                Help

            </button>

        </section>


        <div
            id="typingMessage"
            class="bot-message typing-message d-none">

            <div class="message-avatar">
                🤖
            </div>

            <div class="message-content">

                <div class="bubble typing-bubble">

                    <span></span>
                    <span></span>
                    <span></span>

                </div>

            </div>

        </div>

    `;
}

    // ======================================================
    // TIME
    // ======================================================

    function getCurrentTime() {

        return new Date().toLocaleTimeString([], {

            hour: "2-digit",

            minute: "2-digit"

        });

    }


    // ======================================================
    // ID GENERATOR
    // ======================================================

    function generateConversationId() {

        return "chat_" +
            Date.now() +
            "_" +
            Math.random()
                .toString(36)
                .substring(2, 9);

    }


    // ======================================================
    // TITLE GENERATOR
    // ======================================================

    function generateConversationTitle(message) {

        if (!message || !message.trim()) {

            return "New Conversation";

        }

        let title = message.trim();

        title = title.replace(/\s+/g, " ");

        if (title.length > 35) {

            title = title.substring(0, 35).trim();

            title += "...";

        }

        return title;

    }


    // ======================================================
    // CREATE CONVERSATION
    // ======================================================

    function createConversation(title = "New Conversation") {

        return {

            id: generateConversationId(),

            title: title,

            createdAt: new Date().toISOString(),

            updatedAt: new Date().toISOString(),

            html: getWelcomeHTML()

        };

    }


    // ======================================================
    // SAVE CONVERSATIONS
    // ======================================================

    function saveConversations() {

        localStorage.setItem(

            CONVERSATIONS_KEY,

            JSON.stringify(conversations)

        );

    }


    // ======================================================
    // LOAD CONVERSATIONS
    // ======================================================

    function loadConversations() {

        const stored =
            localStorage.getItem(CONVERSATIONS_KEY);


        // --------------------------------------------------
        // New conversation system already exists
        // --------------------------------------------------

        if (stored) {

            try {

                const parsed = JSON.parse(stored);

                if (Array.isArray(parsed)) {

                    conversations = parsed;

                }

            }

            catch (error) {

                console.warn(
                    "Unable to load saved conversations.",
                    error
                );

                conversations = [];

            }

        }


        // --------------------------------------------------
        // Migrate old single-chat storage
        // --------------------------------------------------

        if (
            conversations.length === 0 &&
            localStorage.getItem(OLD_CHAT_KEY)
        ) {

            const oldChat =
                localStorage.getItem(OLD_CHAT_KEY);


            const migratedConversation =
                createConversation("Previous Conversation");


            migratedConversation.html = oldChat;

            migratedConversation.updatedAt =
                new Date().toISOString();


            conversations.push(
                migratedConversation
            );


            localStorage.removeItem(OLD_CHAT_KEY);

            saveConversations();

        }


        // --------------------------------------------------
        // If no conversation exists
        // --------------------------------------------------

        if (conversations.length === 0) {

            const firstConversation =
                createConversation(
                    "Welcome Conversation"
                );


            conversations.push(
                firstConversation
            );


            saveConversations();

        }


        // --------------------------------------------------
        // Restore active conversation
        // --------------------------------------------------

        const savedActiveId =
            localStorage.getItem(
                ACTIVE_CONVERSATION_KEY
            );


        const activeExists =
            conversations.some(
                conversation =>
                    conversation.id === savedActiveId
            );


        if (
            savedActiveId &&
            activeExists
        ) {

            activeConversationId =
                savedActiveId;

        }

        else {

            activeConversationId =
                conversations[0].id;

            localStorage.setItem(
                ACTIVE_CONVERSATION_KEY,
                activeConversationId
            );

        }

    }


    // ======================================================
    // GET ACTIVE CONVERSATION
    // ======================================================

    function getActiveConversation() {

        return conversations.find(

            conversation =>
                conversation.id ===
                activeConversationId

        );

    }


    // ======================================================
    // SAVE ACTIVE CONVERSATION
    // ======================================================

    function saveActiveConversation() {

        const conversation =
            getActiveConversation();


        if (!conversation || !chatBody) {

            return;

        }


        conversation.html =
            chatBody.innerHTML;


        conversation.updatedAt =
            new Date().toISOString();


        saveConversations();

    }


    // ======================================================
    // RENDER ACTIVE CONVERSATION
    // ======================================================

    function renderActiveConversation() {

        const conversation =
            getActiveConversation();


        if (!conversation || !chatBody) {

            return;

        }


        chatBody.innerHTML =
            conversation.html;


        localStorage.setItem(

            ACTIVE_CONVERSATION_KEY,

            conversation.id

        );


        renderConversationList();

        scrollBottom(false);

    }


    // ======================================================
    // RENDER CONVERSATION LIST
    // ======================================================

    function renderConversationList(
        searchTerm = ""
    ) {

        if (!conversationList) {

            return;

        }


        const normalizedSearch =
            searchTerm
                .trim()
                .toLowerCase();


        const filtered =
            conversations.filter(
                conversation => {

                    if (!normalizedSearch) {

                        return true;

                    }

                    return conversation.title
                        .toLowerCase()
                        .includes(normalizedSearch);

                }
            );


        // --------------------------------------------------
        // Empty search result
        // --------------------------------------------------

        if (filtered.length === 0) {

            conversationList.innerHTML = `

                <div class="history-title">
                    Conversations
                </div>

                <div
                    style="
                        padding:20px 12px;
                        text-align:center;
                        color:#6b7280;
                        font-size:13px;
                    "
                >

                    No conversations found.

                </div>

            `;

            return;

        }


        // --------------------------------------------------
        // Build list
        // --------------------------------------------------

        conversationList.innerHTML = `

            <div class="history-title">
                Conversations
            </div>

        `;


        filtered.forEach(conversation => {

            const item =
                document.createElement("div");


            item.className =
                "history-item";


            if (
                conversation.id ===
                activeConversationId
            ) {

                item.classList.add("active");

            }


            item.dataset.conversationId =
                conversation.id;


            item.innerHTML = `

                <i class="bi bi-chat-left-text"></i>

                <span
                    class="conversation-title"
                    style="
                        flex:1;
                        overflow:hidden;
                        text-overflow:ellipsis;
                        white-space:nowrap;
                    "
                >
                    ${escapeHTML(conversation.title)}
                </span>

                <button
                    type="button"
                    class="delete-conversation"
                    title="Delete conversation"
                    data-conversation-id="${conversation.id}"
                    style="
                        border:none;
                        background:transparent;
                        color:#9ca3af;
                        padding:4px;
                        border-radius:8px;
                        cursor:pointer;
                        flex-shrink:0;
                    "
                >

                    <i class="bi bi-trash"></i>

                </button>

            `;


            conversationList.appendChild(item);

        });

    }


    // ======================================================
    // OPEN CONVERSATION
    // ======================================================

    function openConversation(id) {

        const conversation =
            conversations.find(
                item => item.id === id
            );


        if (!conversation) {

            return;

        }


        // Save current conversation first

        saveActiveConversation();


        activeConversationId =
            conversation.id;


        localStorage.setItem(

            ACTIVE_CONVERSATION_KEY,

            activeConversationId

        );


        renderActiveConversation();


        closeSidebarPanel();


        if (input) {

            setTimeout(() => {

                input.focus();

            }, 100);

        }

    }


    // ======================================================
    // DELETE CONVERSATION
    // ======================================================

    function deleteConversation(id) {

        const index =
            conversations.findIndex(
                conversation =>
                    conversation.id === id
            );


        if (index === -1) {

            return;

        }


        conversations.splice(index, 1);


        // --------------------------------------------------
        // If deleted conversation was active
        // --------------------------------------------------

        if (
            id === activeConversationId
        ) {

            if (conversations.length === 0) {

                const newConversation =
                    createConversation(
                        "Welcome Conversation"
                    );


                conversations.push(
                    newConversation
                );

                activeConversationId =
                    newConversation.id;

            }

            else {

                activeConversationId =
                    conversations[0].id;

            }


            localStorage.setItem(

                ACTIVE_CONVERSATION_KEY,

                activeConversationId

            );


            saveConversations();

            renderActiveConversation();

        }

        else {

            saveConversations();

            renderConversationList();

        }

    }


    // ======================================================
    // NEW CHAT
    // ======================================================

    function createNewChat() {

        // Save current conversation

        saveActiveConversation();


        // --------------------------------------------------
        // Prevent duplicate empty conversations
        // --------------------------------------------------

        const active =
            getActiveConversation();


        if (
            active &&
            active.title === "New Conversation" &&
            isConversationEmpty(active)
        ) {

            renderActiveConversation();

            closeSidebarPanel();

            return;

        }


        // --------------------------------------------------
        // Create new conversation
        // --------------------------------------------------

        const newConversation =
            createConversation(
                "New Conversation"
            );


        conversations.unshift(
            newConversation
        );


        activeConversationId =
            newConversation.id;


        localStorage.setItem(

            ACTIVE_CONVERSATION_KEY,

            activeConversationId

        );


        saveConversations();


        renderActiveConversation();


        closeSidebarPanel();


        if (input) {

            input.value = "";

            input.style.height = "45px";

            setTimeout(() => {

                input.focus();

            }, 150);

        }

    }


    // ======================================================
    // CHECK EMPTY CONVERSATION
    // ======================================================

    function isConversationEmpty(conversation) {

        if (!conversation) {

            return true;

        }


        const temporary =
            document.createElement("div");


        temporary.innerHTML =
            conversation.html;


        const userMessages =
            temporary.querySelectorAll(
                ".user-message"
            );


        return userMessages.length === 0;

    }


    // ======================================================
    // CLEAR CURRENT CHAT
    // ======================================================

    function clearCurrentConversation() {

        const conversation =
            getActiveConversation();


        if (!conversation) {

            return;

        }


        conversation.title =
            "New Conversation";


        conversation.html =
            getWelcomeHTML();


        conversation.updatedAt =
            new Date().toISOString();


        saveConversations();


        renderActiveConversation();


        if (input) {

            input.value = "";

            input.style.height = "45px";

            input.focus();

        }

    }


    // ======================================================
    // SIDEBAR
    // ======================================================

    function openSidebarPanel() {

        if (chatSidebar) {

            chatSidebar.classList.add("open");

        }


        if (sidebarOverlay) {

            sidebarOverlay.classList.add("show");

        }


        renderConversationList(

            searchConversation
                ? searchConversation.value
                : ""

        );

    }


    function closeSidebarPanel() {

        if (chatSidebar) {

            chatSidebar.classList.remove("open");

        }


        if (sidebarOverlay) {

            sidebarOverlay.classList.remove("show");

        }

    }


    // ======================================================
    // CHAT WINDOW
    // ======================================================

    function openChat() {

        if (!chatWindow) {

            return;

        }


        chatWindow.style.display =
            "flex";


        requestAnimationFrame(() => {

            chatWindow.classList.add(
                "chat-visible"
            );

        });


        if (input) {

            setTimeout(() => {

                input.focus();

            }, 100);

        }

    }


    function closeChatWindow() {

        if (!chatWindow) {

            return;

        }


        saveActiveConversation();


        chatWindow.classList.remove(
            "chat-visible"
        );


        setTimeout(() => {

            chatWindow.style.display =
                "none";

        }, 200);


        closeSidebarPanel();

    }


    // ======================================================
    // MINIMIZE
    // ======================================================

    // ======================================================
// MINIMIZE
// ======================================================

function toggleMinimize() {

    if (!chatWindow) {
        return;
    }

    // Hide the entire chatbot window
    chatWindow.style.display = "none";
}

    // ======================================================
    // SCROLL
    // ======================================================

    function scrollBottom(smooth = true) {

        if (!chatBody) {

            return;

        }


        chatBody.scrollTo({

            top: chatBody.scrollHeight,

            behavior:
                smooth
                    ? "smooth"
                    : "auto"

        });

    }


    // ======================================================
    // ESCAPE HTML
    // ======================================================

    function escapeHTML(text) {

        const div =
            document.createElement("div");


        div.innerText =
            text ?? "";


        return div.innerHTML;

    }


    // ======================================================
    // TYPING INDICATOR
    // ======================================================

    function showTypingIndicator() {
    const typing =
        document.getElementById(
            "typingMessage"
        );

    if (!typing || !chatBody) {
        return;
    }

    // Move the typing indicator to the very bottom
    // of the chat messages every time it is shown.
    chatBody.appendChild(typing);

    // Make the typing indicator visible.
    typing.classList.remove("d-none");

    // Scroll so the latest message and typing indicator are visible.
    scrollBottom();
}


    function hideTypingIndicator() {

        const typing =
            document.getElementById(
                "typingMessage"
            );


        if (!typing) {

            return;

        }


        typing.classList.add(
            "d-none"
        );

    }


    // ======================================================
    // SEND BUTTON
    // ======================================================

    function disableSendButton() {

        if (!sendBtn) {

            return;

        }


        sendBtn.disabled = true;


        sendBtn.innerHTML = `

            <span
                class="spinner-border spinner-border-sm"
            ></span>

        `;

    }


    function enableSendButton() {

        if (!sendBtn) {

            return;

        }


        sendBtn.disabled = false;


        sendBtn.innerHTML = `

            <i class="bi bi-send-fill"></i>

        `;

    }


    // ======================================================
    // APPEND USER MESSAGE
    // ======================================================

    function appendUserMessage(message) {

        if (!chatBody) {

            return;

        }


        chatBody.insertAdjacentHTML(

            "beforeend",

            `

            <div class="user-message">

                <div class="message-content">

                    <div class="bubble">

                        ${escapeHTML(message)}

                    </div>

                    <div class="message-time">

                        ${getCurrentTime()}

                    </div>

                </div>

            </div>

            `

        );


        scrollBottom();

    }

// ======================================================
// FORMAT BOT MESSAGE
// ======================================================

function formatBotMessage(message) {

    if (!message) {
        return "";
    }

    let formatted =
        escapeHTML(message);

    // Bold: **text**
    formatted =
        formatted.replace(
            /\*\*(.*?)\*\*/g,
            "<strong>$1</strong>"
        );

    // Numbered lists
    formatted =
        formatted.replace(
            /^(\d+)\.\s+(.*)$/gm,
            "<div class=\"bot-list-item\"><strong>$1.</strong> $2</div>"
        );

    // Bullet points
    formatted =
        formatted.replace(
            /^[•*-]\s+(.*)$/gm,
            "<div class=\"bot-list-item\">• $1</div>"
        );

    // Line breaks
    formatted =
        formatted.replace(
            /\n/g,
            "<br>"
        );

    return formatted;

}
    // ======================================================
    // APPEND BOT MESSAGE
    // ======================================================

    function appendBotMessage(message) {

        if (!chatBody) {

            return;

        }


        chatBody.insertAdjacentHTML(

            "beforeend",

            `

            <div class="bot-message">

                <div class="message-avatar">

                    🤖

                </div>

                <div class="message-content">

    <div class="bubble">

        ${formatBotMessage(message)}

    </div>

    <div class="message-actions">

    <button
        type="button"
        class="copy-response-btn"
        title="Copy response"
        aria-label="Copy response"
    >

        <i class="bi bi-copy"></i>


    </button>

    <button
        type="button"
        class="regenerate-response-btn"
        title="Regenerate response"
        aria-label="Regenerate response"
    >

        <i class="bi bi-arrow-clockwise"></i>


    </button>

</div>

    <div class="message-time">

        ${getCurrentTime()}

    </div>

</div>

            </div>

            `

        );


        scrollBottom();

    }

// ======================================================
// COPY BOT RESPONSE
// ======================================================

async function copyBotResponse(button) {

    if (!button) {
        return;
    }

    const botMessage =
        button.closest(".bot-message");

    if (!botMessage) {
        return;
    }

    const bubble =
        botMessage.querySelector(".bubble");

    if (!bubble) {
        return;
    }

    const textToCopy =
        bubble.innerText.trim();

    if (!textToCopy) {
        return;
    }

    try {

        await navigator.clipboard.writeText(
            textToCopy
        );

        const icon =
            button.querySelector("i");

        const text =
            button.querySelector(
                ".copy-response-text"
            );

        if (icon) {
            icon.className = "bi bi-check2";
        }

        if (text) {
            text.textContent = "Copied";
        }

        button.classList.add("copied");

        setTimeout(() => {

            if (!button.isConnected) {
                return;
            }

            if (icon) {
                icon.className = "bi bi-copy";
            }

            if (text) {
                text.textContent = "Copy";
            }

            button.classList.remove("copied");

        }, 1600);

    }

    catch (error) {

        console.error(
            "Unable to copy chatbot response:",
            error
        );

    }

}
// ======================================================
// REGENERATE BOT RESPONSE
// ======================================================

async function regenerateResponse(button) {

    if (
        !button ||
        isSending ||
        !chatBody
    ) {

        return;

    }


    const botMessage =
        button.closest(".bot-message");


    if (!botMessage) {

        return;

    }


    // Find the previous user message

    let userMessage =
        botMessage.previousElementSibling;


    while (
        userMessage &&
        !userMessage.classList.contains(
            "user-message"
        )
    ) {

        userMessage =
            userMessage.previousElementSibling;

    }


    if (!userMessage) {

        return;

    }


    const userBubble =
        userMessage.querySelector(
            ".bubble"
        );


    if (!userBubble) {

        return;

    }


    const originalMessage =
        userBubble.innerText.trim();


    if (!originalMessage) {

        return;

    }


    isSending = true;


    // Disable all regenerate buttons

    document
        .querySelectorAll(
            ".regenerate-response-btn"
        )
        .forEach(btn => {

            btn.disabled = true;

        });


    // Remove old response

    botMessage.remove();


    // Show typing indicator

    showTypingIndicator();


    try {

        const response =
            await fetch(
                "/api/chatbot",
                {

                    method: "POST",

                    headers: {

                        "Content-Type":
                            "application/json"

                    },

                    body:
                        JSON.stringify({

                            message:
                                originalMessage,

                            conversationId:
                                activeConversationId,

                            chatScope:
                                CHAT_SCOPE

                        })

                }
            );


        if (!response.ok) {

            throw new Error(
                "Chatbot request failed."
            );

        }


        const data =
            await response.json();


        hideTypingIndicator();


        const reply =
            data.reply ||
            data.response ||
            "I couldn't generate a response.";


        appendBotMessage(reply);


        saveActiveConversation();


        renderConversationList();

    }

    catch (error) {

        console.error(
            "Regenerate response error:",
            error
        );


        hideTypingIndicator();


        appendBotMessage(

            "Sorry, I couldn't regenerate the response."

        );


        saveActiveConversation();

    }

    finally {

        isSending = false;


        if (input) {

            input.focus();

        }

    }

}
    // ======================================================
    // UPDATE CONVERSATION TITLE
    // ======================================================

    function updateConversationTitle(
        message
    ) {

        const conversation =
            getActiveConversation();


        if (!conversation) {

            return;

        }


        // Only generate a title for
        // a brand-new conversation.

        if (
            conversation.title ===
                "New Conversation" ||
            conversation.title ===
                "Welcome Conversation"
        ) {

            conversation.title =
                generateConversationTitle(
                    message
                );

        }

    }


    // ======================================================
    // SEND MESSAGE
    // ======================================================

    async function sendMessage() {

        if (
            !input ||
            !chatBody ||
            isSending
        ) {

            return;

        }


        const message =
            input.value.trim();


        if (!message) {

            return;

        }


        const conversation =
            getActiveConversation();


        if (!conversation) {

            return;

        }


        isSending = true;


        disableSendButton();


        // --------------------------------------------------
        // Update title before adding message
        // --------------------------------------------------

        updateConversationTitle(
            message
        );


        // --------------------------------------------------
        // Add user message
        // --------------------------------------------------

        appendUserMessage(message);


        // --------------------------------------------------
        // Clear input
        // --------------------------------------------------

        input.value = "";

        input.style.height =
            "45px";


        // --------------------------------------------------
        // Save immediately
        // --------------------------------------------------

        saveActiveConversation();


        renderConversationList();


        // --------------------------------------------------
        // Typing indicator
        // --------------------------------------------------

        showTypingIndicator();


        try {

            const response =
                await fetch(
                    "/api/chatbot",
                    {

                        method: "POST",

                        headers: {

                            "Content-Type":
                                "application/json"

                        },

                        body:
                            JSON.stringify({

                                message:
                                    message,

                                conversationId:
                                    activeConversationId,

                                chatScope:
                                    CHAT_SCOPE

                            })

                    }
                );


            if (!response.ok) {

                throw new Error(
                    "Chatbot request failed."
                );

            }


            const data =
                await response.json();


            hideTypingIndicator();


            const reply =
                data.reply ||
                data.response ||
                "I couldn't generate a response.";


            appendBotMessage(reply);


            saveActiveConversation();


            renderConversationList();

        }

        catch (error) {

            console.error(
                "Chatbot error:",
                error
            );


            hideTypingIndicator();


            appendBotMessage(

                "Sorry, something went wrong while contacting the chatbot."

            );


            saveActiveConversation();

        }

        finally {

            enableSendButton();

            isSending = false;


            if (input) {

                input.focus();

            }

        }

    }


    // ======================================================
    // SUGGESTION BUTTONS
    // ======================================================
    // Event delegation is intentionally preserved.
    // This means dynamically recreated suggestions
    // continue to work.

    document.addEventListener(
        "click",
        function (event) {

            const suggestion =
                event.target.closest(
                    ".suggestion-btn"
                );


            if (
                !suggestion ||
                !input ||
                isSending
            ) {

                return;

            }


            input.value =
                suggestion.innerText.trim();


            sendMessage();

        }
    );
    // ======================================================
// COPY RESPONSE BUTTONS
// ======================================================

document.addEventListener(
    "click",
    function (event) {

        const copyButton =
            event.target.closest(
                ".copy-response-btn"
            );

        if (!copyButton) {
            return;
        }

        event.preventDefault();

        event.stopPropagation();

        copyBotResponse(copyButton);

    }
);
// ======================================================
// REGENERATE RESPONSE BUTTONS
// ======================================================

document.addEventListener(
    "click",
    function (event) {

        const regenerateButton =
            event.target.closest(
                ".regenerate-response-btn"
            );


        if (!regenerateButton) {

            return;

        }


        event.preventDefault();

        event.stopPropagation();


        regenerateResponse(
            regenerateButton
        );

    }
);

    // ======================================================
    // CONVERSATION LIST EVENTS
    // ======================================================

    if (conversationList) {

        conversationList.addEventListener(
            "click",
            function (event) {

                // ------------------------------------------
                // Delete conversation
                // ------------------------------------------

                const deleteButton =
                    event.target.closest(
                        ".delete-conversation"
                    );


                if (deleteButton) {

                    event.stopPropagation();


                    const id =
                        deleteButton.dataset
                            .conversationId;


                    deleteConversation(id);


                    return;

                }


                // ------------------------------------------
                // Open conversation
                // ------------------------------------------

                const historyItem =
                    event.target.closest(
                        ".history-item"
                    );


                if (!historyItem) {

                    return;

                }


                const id =
                    historyItem.dataset
                        .conversationId;


                if (id) {

                    openConversation(id);

                }

            }
        );

    }


    // ======================================================
    // SEARCH CONVERSATIONS
    // ======================================================

    if (searchConversation) {

        searchConversation.addEventListener(
            "input",
            function () {

                renderConversationList(
                    this.value
                );

            }
        );

    }


    // ======================================================
    // NEW CHAT
    // ======================================================

    if (newChatBtn) {

        newChatBtn.addEventListener(
            "click",
            function () {

                createNewChat();

            }
        );

    }


    // ======================================================
    // CLEAR CHAT
    // ======================================================

    if (clearChat) {

        clearChat.addEventListener(
            "click",
            function () {

                clearCurrentConversation();

            }
        );

    }


    // ======================================================
    // SIDEBAR BUTTONS
    // ======================================================

    if (menuButton) {

        menuButton.addEventListener(
            "click",
            openSidebarPanel
        );

    }


    if (closeSidebar) {

        closeSidebar.addEventListener(
            "click",
            closeSidebarPanel
        );

    }


    if (sidebarOverlay) {

        sidebarOverlay.addEventListener(
            "click",
            closeSidebarPanel
        );

    }


    // ======================================================
    // CHAT WINDOW BUTTONS
    // ======================================================

    if (chatButton) {

        chatButton.addEventListener(
            "click",
            openChat
        );

    }


    if (closeChat) {

        closeChat.addEventListener(
            "click",
            closeChatWindow
        );

    }


    if (minimizeChat) {

        minimizeChat.addEventListener(
            "click",
            toggleMinimize
        );

    }


    // ======================================================
    // SEND BUTTON
    // ======================================================

    if (sendBtn) {

        sendBtn.addEventListener(
            "click",
            function () {

                sendMessage();

            }
        );

    }


    // ======================================================
    // ENTER KEY
    // ======================================================

    if (input) {

        input.addEventListener(
            "keydown",
            function (event) {

                if (
                    event.key === "Enter" &&
                    !event.shiftKey
                ) {

                    event.preventDefault();


                    sendMessage();

                }

            }
        );

    }


    // ======================================================
    // AUTO EXPAND TEXTAREA
    // ======================================================

    if (input) {

        input.addEventListener(
            "input",
            function () {

                this.style.height =
                    "45px";


                this.style.height =
                    this.scrollHeight +
                    "px";

            }
        );

    }


    // ======================================================
    // SAVE BEFORE PAGE CLOSE
    // ======================================================

    window.addEventListener(
        "beforeunload",
        function () {

            saveActiveConversation();

        }
    );


    // ======================================================
    // LOGIN PAGE FUNCTIONS
    // ======================================================

    window.toggleStudentPassword =
        function () {

            const password =
                document.getElementById(
                    "studentPassword"
                );


            if (password) {

                password.type =
                    password.type === "password"
                        ? "text"
                        : "password";

            }

        };


    window.toggleAdminPassword =
        function () {

            const password =
                document.getElementById(
                    "adminPassword"
                );


            if (password) {

                password.type =
                    password.type === "password"
                        ? "text"
                        : "password";

            }

        };


    window.showStudent =
        function () {

            const studentForm =
                document.getElementById(
                    "studentForm"
                );

            const adminForm =
                document.getElementById(
                    "adminForm"
                );

            const studentTab =
                document.getElementById(
                    "studentTab"
                );

            const adminTab =
                document.getElementById(
                    "adminTab"
                );


            if (studentForm) {

                studentForm.style.display =
                    "block";

            }


            if (adminForm) {

                adminForm.style.display =
                    "none";

            }


            if (studentTab) {

                studentTab.classList.add(
                    "active"
                );

            }


            if (adminTab) {

                adminTab.classList.remove(
                    "active"
                );

            }

        };


    window.showAdmin =
        function () {

            const studentForm =
                document.getElementById(
                    "studentForm"
                );

            const adminForm =
                document.getElementById(
                    "adminForm"
                );

            const studentTab =
                document.getElementById(
                    "studentTab"
                );

            const adminTab =
                document.getElementById(
                    "adminTab"
                );


            if (studentForm) {

                studentForm.style.display =
                    "none";

            }


            if (adminForm) {

                adminForm.style.display =
                    "block";

            }


            if (adminTab) {

                adminTab.classList.add(
                    "active"
                );

            }


            if (studentTab) {

                studentTab.classList.remove(
                    "active"
                );

            }

        };


    // ======================================================
    // INITIALIZE CHATBOT
    // ======================================================

    loadConversations();


    renderActiveConversation();


    // ======================================================
    // INITIAL AUTO FOCUS
    // ======================================================

    if (chatButton) {

        chatButton.addEventListener(
            "click",
            function () {

                setTimeout(
                    function () {

                        if (input) {

                            input.focus();

                        }

                    },
                    300
                );

            }
        );

    }


    console.log(
        "SmartCampusAI chatbot initialized."
    );

});
