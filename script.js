const form = document.getElementById('chat-form');
const input = document.getElementById('user-input');
const chatBox = document.getElementById('chat-box');

const BACKEND_URL = 'http://localhost:3000'; 

form.addEventListener('submit', async function (e) {
  e.preventDefault();

  const userMessage = input.value.trim();
  if (!userMessage) return;

  appendMessage('user', userMessage);
  input.value = '';

  const thinkingMessage = appendMessage('bot', 'Gemini is thinking...');

  try {
    const response = await fetch(`${BACKEND_URL}/generate-text`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ message: userMessage })
    });

    const data = await response.json();

    thinkingMessage.remove();

    // Tampilkan balasan dari bot
    if (response.ok) {
      appendMessage('bot', data.reply);
    } else {
      appendMessage('bot', `Error: ${data.message || 'Terjadi kesalahan saat berkomunikasi dengan server.'}`);
    }

  } catch (error) {
    console.error('Error:', error);
    thinkingMessage.remove();
    appendMessage('bot', 'Error: Tidak dapat terhubung ke server.');
  }
});

function appendMessage(sender, text) {
  const msg = document.createElement('div');
  msg.classList.add('message', sender);
  msg.textContent = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
  return msg; 
}