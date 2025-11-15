// YouTube Shorts Auto Scroll Extension
(function() {
  'use strict';

  let isEnabled = true;
  let currentVideo = null;
  let checkInterval = null;

  // Check if we're on YouTube Shorts
  function isOnShorts() {
    return window.location.pathname.includes('/shorts/');
  }

  // Get the current video element
  function getCurrentVideo() {
    // Try multiple selectors
    return document.querySelector('ytd-reel-video-renderer[is-active] video') ||
           document.querySelector('video.video-stream') ||
           document.querySelector('ytd-shorts video');
  }

  // Scroll to next short - Multiple methods
  function scrollToNext() {
    if (!isEnabled || !isOnShorts()) return;

    console.log('🎬 YouTube Shorts Auto Scroll: Moving to next short');
    
    // Method 1: Click the next button if available
    const nextButton = document.querySelector('#navigation-button-down button') ||
                      document.querySelector('button[aria-label*="Next"]');
    if (nextButton) {
      console.log('✅ Clicking next button');
      nextButton.click();
      return;
    }

    // Method 2: Simulate Arrow Down key press
    console.log('⌨️ Simulating Arrow Down key');
    ['keydown', 'keypress', 'keyup'].forEach(eventType => {
      const event = new KeyboardEvent(eventType, {
        key: 'ArrowDown',
        code: 'ArrowDown',
        keyCode: 40,
        which: 40,
        bubbles: true,
        cancelable: true,
        view: window
      });
      document.body.dispatchEvent(event);
      document.dispatchEvent(event);
    });

    // Method 3: Scroll the container
    setTimeout(() => {
      const shortsContainer = document.querySelector('ytd-shorts') || 
                             document.querySelector('#shorts-container');
      if (shortsContainer) {
        console.log('📜 Scrolling container');
        shortsContainer.scrollBy({
          top: window.innerHeight,
          behavior: 'smooth'
        });
      }
    }, 200);

    // Method 4: Force window scroll
    setTimeout(() => {
      window.scrollBy({
        top: window.innerHeight,
        behavior: 'smooth'
      });
    }, 400);
  }

  // Check if video is near end or ended
  function checkVideoProgress() {
    if (!isEnabled || !isOnShorts()) return;

    const video = getCurrentVideo();
    if (!video) return;

    // Check if video ended or is within 0.5 seconds of ending
    if (video.ended || (video.duration - video.currentTime < 0.5 && video.duration > 0)) {
      console.log('🎬 Video ended - Auto scrolling...');
      clearInterval(checkInterval);
      setTimeout(() => {
        scrollToNext();
        // Restart checking after scroll
        setTimeout(() => {
          startVideoMonitoring();
        }, 2000);
      }, 500);
    }
  }

  // Start monitoring video
  function startVideoMonitoring() {
    // Clear any existing interval
    if (checkInterval) {
      clearInterval(checkInterval);
    }

    const video = getCurrentVideo();
    if (!video) {
      console.log('❌ No video found');
      return;
    }

    console.log('✅ Started monitoring video');

    // Check video progress every 500ms
    checkInterval = setInterval(checkVideoProgress, 500);

    // Also add ended event listener as backup
    if (video !== currentVideo) {
      if (currentVideo) {
        currentVideo.removeEventListener('ended', onVideoEnded);
      }
      currentVideo = video;
      currentVideo.addEventListener('ended', onVideoEnded);
    }
  }

  // Handle video end event (backup method)
  function onVideoEnded() {
    console.log('🎬 Video ended event triggered');
    clearInterval(checkInterval);
    setTimeout(() => {
      scrollToNext();
      setTimeout(startVideoMonitoring, 2000);
    }, 500);
  }

  // Watch for URL changes (YouTube is a SPA)
  let lastUrl = location.href;
  function checkUrlChange() {
    const currentUrl = location.href;
    if (currentUrl !== lastUrl) {
      lastUrl = currentUrl;
      console.log('🔄 URL changed:', currentUrl);
      
      if (isOnShorts()) {
        setTimeout(startVideoMonitoring, 1500);
      } else {
        clearInterval(checkInterval);
      }
    }
  }

  // Watch for DOM changes
  const observer = new MutationObserver(() => {
    checkUrlChange();
    
    if (isOnShorts() && !checkInterval) {
      startVideoMonitoring();
    }
  });

  // Initialize extension
  function init() {
    console.log('🚀 YouTube Shorts Auto Scroll: Extension loaded');
    
    // Start observing
    observer.observe(document.body, {
      childList: true,
      subtree: true
    });

    // Check URL changes periodically
    setInterval(checkUrlChange, 1000);

    // Start monitoring if already on shorts
    if (isOnShorts()) {
      setTimeout(startVideoMonitoring, 2000);
    }

    // Listen for messages from popup
    chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
      if (request.action === 'toggle') {
        isEnabled = request.enabled;
        console.log('🎬 YouTube Shorts Auto Scroll:', isEnabled ? '✅ Enabled' : '❌ Disabled');
        if (isEnabled && isOnShorts()) {
          startVideoMonitoring();
        } else {
          clearInterval(checkInterval);
        }
        sendResponse({ success: true });
      } else if (request.action === 'getStatus') {
        sendResponse({ enabled: isEnabled });
      }
      return true;
    });
  }

  // Start the extension
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
