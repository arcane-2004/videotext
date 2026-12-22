
chrome.runtime.onInstalled.addListener(() => {
  console.log('VideoText extension installed')
})

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'START_SELECTION') {
    console.log('Selection request received')

    chrome.tabs.query({ active: true, currentWindow: true }, async (tabs) => {
      try {
        const tabId = tabs[0]?.id

        if (!tabId) {
          throw new Error('No active browser tab found')
        }

        await chrome.scripting.executeScript({
          target: { tabId },
          files: ['content.js']
        })

        const response = await chrome.tabs.sendMessage(tabId, {
          type: 'ACTIVATE_SELECTION'
        })

        sendResponse(response)
      } catch (error) {
        console.error('Selection activation failed:', error)

        sendResponse({
          success: false,
          message: error.message
        })
      }
    })

    return true
  }
})
