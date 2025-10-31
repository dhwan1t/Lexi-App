// Reading Highlight Module for Dyslexia Learning Companion Extension

class ReadingHighlighter {
  constructor() {
    this.mode = 'none' // 'none', 'word', 'line', 'sentence'
    this.currentElement = null
    this.currentIndex = 0
    this.elements = []
    this.highlightClass = 'dyslexia-tts-highlight'
    this.lineClass = 'dyslexia-reading-line'
    this.isActive = false
    this.autoScroll = true
  }

  init() {
    this.collectReadableElements()
    return this.elements.length > 0
  }

  collectReadableElements() {
    // Get all readable text elements
    const selectors = 'p, h1, h2, h3, h4, h5, h6, li, td, blockquote, article > div'
    const nodeList = document.querySelectorAll(selectors)
    
    this.elements = Array.from(nodeList).filter(el => {
      // Filter visible elements with meaningful text
      return el.offsetParent !== null && 
             el.textContent.trim().length > 0 &&
             !el.classList.contains('dyslexia-floating-controls') &&
             !el.classList.contains('dyslexia-status-indicator')
    })
  }

  setMode(mode) {
    this.clear()
    this.mode = mode
    this.currentIndex = 0
    
    if (mode !== 'none') {
      this.isActive = true
      this.init()
    } else {
      this.isActive = false
    }
  }

  highlightWord(word, element) {
    if (!element || !word) return null

    const text = element.textContent
    const index = text.indexOf(word)
    
    if (index === -1) return null

    // Create highlight span
    const range = document.createRange()
    const textNode = this.getTextNode(element, index, word.length)
    
    if (!textNode) return null

    try {
      range.setStart(textNode, index)
      range.setEnd(textNode, index + word.length)
      
      const span = document.createElement('span')
      span.className = this.highlightClass
      range.surroundContents(span)
      
      if (this.autoScroll) {
        span.scrollIntoView({
          behavior: 'smooth',
          block: 'center'
        })
      }
      
      return span
    } catch (error) {
      console.error('Error highlighting word:', error)
      return null
    }
  }

  highlightLine(element) {
    if (!element) return false

    this.clearLineHighlights()
    element.classList.add(this.lineClass)
    
    if (this.autoScroll) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      })
    }
    
    this.currentElement = element
    return true
  }

  highlightSentence(sentence, element) {
    if (!element || !sentence) return null

    // Similar to word highlight but for full sentence
    const text = element.textContent
    const index = text.indexOf(sentence)
    
    if (index === -1) return null

    const range = document.createRange()
    const textNode = this.getTextNode(element, index, sentence.length)
    
    if (!textNode) return null

    try {
      range.setStart(textNode, index)
      range.setEnd(textNode, index + sentence.length)
      
      const span = document.createElement('span')
      span.className = this.highlightClass
      range.surroundContents(span)
      
      if (this.autoScroll) {
        span.scrollIntoView({
          behavior: 'smooth',
          block: 'center'
        })
      }
      
      return span
    } catch (error) {
      console.error('Error highlighting sentence:', error)
      return null
    }
  }

  next() {
    if (!this.isActive || this.elements.length === 0) return false

    this.currentIndex = (this.currentIndex + 1) % this.elements.length
    const element = this.elements[this.currentIndex]
    
    if (this.mode === 'line') {
      return this.highlightLine(element)
    } else if (this.mode === 'word') {
      // Word-by-word would need more complex implementation
      return this.highlightLine(element)
    } else if (this.mode === 'sentence') {
      // Sentence highlighting
      return this.highlightLine(element)
    }
    
    return false
  }

  previous() {
    if (!this.isActive || this.elements.length === 0) return false

    this.currentIndex = this.currentIndex === 0 
      ? this.elements.length - 1 
      : this.currentIndex - 1
      
    const element = this.elements[this.currentIndex]
    
    if (this.mode === 'line') {
      return this.highlightLine(element)
    }
    
    return false
  }

  clearWordHighlights() {
    const highlights = document.querySelectorAll(`.${this.highlightClass}`)
    highlights.forEach(span => {
      const parent = span.parentNode
      if (parent) {
        // Replace span with its text content
        const text = span.textContent
        parent.replaceChild(document.createTextNode(text), span)
        // Normalize to merge adjacent text nodes
        parent.normalize()
      }
    })
  }

  clearLineHighlights() {
    const lines = document.querySelectorAll(`.${this.lineClass}`)
    lines.forEach(el => el.classList.remove(this.lineClass))
  }

  clear() {
    this.clearWordHighlights()
    this.clearLineHighlights()
    this.currentElement = null
    this.currentIndex = 0
  }

  reset() {
    this.clear()
    this.mode = 'none'
    this.isActive = false
    this.elements = []
  }

  getTextNode(element, charIndex, length) {
    // Helper to find the text node at a specific character index
    let currentIndex = 0
    
    function findTextNode(node) {
      if (node.nodeType === Node.TEXT_NODE) {
        const nodeLength = node.textContent.length
        if (currentIndex + nodeLength > charIndex) {
          return node
        }
        currentIndex += nodeLength
      } else {
        for (let child of node.childNodes) {
          const result = findTextNode(child)
          if (result) return result
        }
      }
      return null
    }
    
    return findTextNode(element)
  }

  setAutoScroll(enabled) {
    this.autoScroll = enabled
  }

  getStatus() {
    return {
      mode: this.mode,
      isActive: this.isActive,
      currentIndex: this.currentIndex,
      totalElements: this.elements.length,
      autoScroll: this.autoScroll
    }
  }

  // Focus mode - dim everything except current element
  enableFocusMode() {
    document.body.classList.add('dyslexia-focus-mode')
    this.dimAllExcept(this.currentElement)
  }

  disableFocusMode() {
    document.body.classList.remove('dyslexia-focus-mode')
    this.clearDimming()
  }

  dimAllExcept(focusedElement) {
    this.elements.forEach(el => {
      if (el !== focusedElement) {
        el.classList.add('dyslexia-dimmed')
      } else {
        el.classList.add('dyslexia-focused')
      }
    })
  }

  clearDimming() {
    this.elements.forEach(el => {
      el.classList.remove('dyslexia-dimmed', 'dyslexia-focused')
    })
  }

  // Keyboard navigation support
  setupKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
      if (!this.isActive) return

      // Alt + Arrow keys for navigation
      if (e.altKey) {
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
          e.preventDefault()
          this.next()
        } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
          e.preventDefault()
          this.previous()
        }
      }
    })
  }
}

// Export for use in content script
if (typeof module !== 'undefined' && module.exports) {
  module.exports = ReadingHighlighter
}

