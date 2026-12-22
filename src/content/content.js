
if (!globalThis.videoTextContentScriptLoaded) {
    globalThis.videoTextContentScriptLoaded = true

    let isSelectionModeActive = false
    let highlightedElement = null
    let selectedElement = null
    let originalOutline = ''
    let originalOutlineOffset = ''


    function handleMouseMove(event) {
        if (!isSelectionModeActive) return
        if (!(event.target instanceof Element)) return

        const currentElement = event.target.closest(
            'p, h1, h2, h3, h4, h5, h6, img, video, a, button, li, td, th'
        ) || event.target

        const ignoredTags = ['SCRIPT', 'STYLE', 'META', 'LINK', 'HEAD', 'TITLE', 'NOSCRIPT']

        if (ignoredTags.includes(currentElement.tagName)) {
            restoreHighlightedElement()
            return
        }

        if (!isElementVisible(currentElement)) {
            restoreHighlightedElement()
            return
        }

        if (currentElement.closest('[data-videotext-ui]')) {
            restoreHighlightedElement()
            return
        }

        if (currentElement === highlightedElement) return

        if (highlightedElement) {
            highlightedElement.style.outline = originalOutline
            highlightedElement.style.outlineOffset = originalOutlineOffset
        }

        highlightedElement = currentElement

        originalOutline = currentElement.style.outline
        originalOutlineOffset = currentElement.style.outlineOffset

        currentElement.style.outline = '2px solid #ff9800'
        currentElement.style.outlineOffset = '2px'
    }

    function handleElementClick(event) {
        if (!isSelectionModeActive) return
        if (!(event.target instanceof Element)) return

        if (!event.metaKey && !event.ctrlKey) return

        event.preventDefault()
        event.stopPropagation()

        selectedElement = identifyVisualElement(
            highlightedElement || event.target
        )

        const captureType = getCaptureType(selectedElement)

        console.log('Selected element:', selectedElement)
        console.log('Capture type:', captureType)
        if (captureType === 'image') {
            const imageDetails = getImageCaptureDetails(selectedElement)

            console.log('Image capture details:', imageDetails)
        }

        console.log('Visual content selected:', selectedElement)
    }

    function identifyVisualElement(element) {
        const visualElement = element.closest('video, img, canvas, svg')

        if (visualElement) {
            return visualElement
        }

        return element
    }

    function getCaptureType(element) {
        const tagName = element.tagName.toLowerCase()

        switch (tagName) {
            case 'video':
                return 'video'

            case 'img':
                return 'image'

            case 'canvas':
                return 'canvas'

            case 'svg':
                return 'svg'

            default:
                return 'screenshot'
        }
    }

    function getImageCaptureDetails(element) {
        if (!(element instanceof HTMLImageElement)) return null

        const rect = element.getBoundingClientRect()

        return {
            x: rect.left,
            y: rect.top,
            width: rect.width,
            height: rect.height,
            devicePixelRatio: window.devicePixelRatio
        }
    }


    function isElementVisible(element) {
        const style = window.getComputedStyle(element)
        const rect = element.getBoundingClientRect()

        return (
            style.display !== 'none' &&
            style.visibility !== 'hidden' &&
            style.opacity !== '0' &&
            rect.width > 0 &&
            rect.height > 0
        )
    }


    function restoreHighlightedElement() {
        if (!highlightedElement) return

        highlightedElement.style.outline = originalOutline
        highlightedElement.style.outlineOffset = originalOutlineOffset

        highlightedElement = null
    }


    function handleMouseLeave() {
        if (highlightedElement) {
            highlightedElement.style.outline = originalOutline
            highlightedElement.style.outlineOffset = originalOutlineOffset

            highlightedElement = null
        }
    }



    function stopSelectionMode() {
        isSelectionModeActive = false

        // if (highlightedElement) {
        //     highlightedElement.style.outline = originalOutline
        //     highlightedElement.style.outlineOffset = originalOutlineOffset
        // }

        // highlightedElement = null
        restoreHighlightedElement()

        document.removeEventListener('mousemove', handleMouseMove)
        document.removeEventListener('keydown', handleKeyDown)
        document.removeEventListener('mouseleave', handleMouseLeave)
        document.removeEventListener('click', handleElementClick, true)

        console.log('Selection mode deactivated')
    }

    function handleKeyDown(event) {
        if (event.key === 'Escape') {
            stopSelectionMode()
        }
    }


    chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
        if (message.type === 'ACTIVATE_SELECTION') {
            isSelectionModeActive = true

            document.addEventListener('mousemove', handleMouseMove)
            document.addEventListener('keydown', handleKeyDown)
            document.addEventListener('mouseleave', handleMouseLeave)
            document.addEventListener('click', handleElementClick, true)

            console.log('Selection mode activation received')

            sendResponse({
                success: true,
                message: 'Content script received the activation request'
            })
        }
    })
}
