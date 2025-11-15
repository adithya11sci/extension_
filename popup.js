// Popup script for YouTube Shorts Auto Scroll Extension

const toggleButton = document.getElementById('toggleButton');
const status = document.getElementById('status');

// Load saved state
chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
  if (tabs[0]) {
    chrome.tabs.sendMessage(tabs[0].id, { action: 'getStatus' }, (response) => {
      if (response && response.enabled !== undefined) {
        toggleButton.checked = response.enabled;
        updateStatus(response.enabled);
      }
    });
  }
});

// Handle toggle
toggleButton.addEventListener('change', () => {
  const enabled = toggleButton.checked;
  
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs[0]) {
      chrome.tabs.sendMessage(tabs[0].id, { 
        action: 'toggle', 
        enabled: enabled 
      }, (response) => {
        if (response && response.success) {
          updateStatus(enabled);
        }
      });
    }
  });
});

function updateStatus(enabled) {
  status.textContent = enabled ? 'Auto Scroll: ON' : 'Auto Scroll: OFF';
  status.style.color = enabled ? '#2ecc71' : '#e74c3c';
}
