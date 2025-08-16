let startX = 0
let endX = 0
let isMouseDown = false
 
export function registerHandlers({ onSwipeLeft, onSwipeRight, threshold = 50 }) {
 
    const handleSwipe = (diffX) => {
        if (diffX > threshold) {
            onSwipeRight?.()
          } else if (diffX < -threshold) {
            onSwipeLeft?.()
          }
    }
 
    const handleTouchStart = (e) => {
        startX = e.touches[0].clientX
    }
    
    const handleTouchMove = (e) => {
        endX = e.touches[0].clientX
    }
    
    const handleTouchEnd = () => {
        const diffX = endX - startX
        handleSwipe(diffX)
    }
 
    const handleMouseDown = (e) => {
        isMouseDown = true
        startX = e.clientX
    }
    
    const handleMouseMove = (e) => {
        if (!isMouseDown) return
        endX = e.clientX
    }
    
    const handleMouseUp = () => {
        if (!isMouseDown) return
        isMouseDown = false
        const diffX = endX - startX
        handleSwipe(diffX)
    }
 
    document.addEventListener('touchstart', handleTouchStart)
    document.addEventListener('touchmove', handleTouchMove)
    document.addEventListener('touchend', handleTouchEnd)
  
    document.addEventListener('mousedown', handleMouseDown)
    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseup', handleMouseUp)
 
    return () => {
        document.removeEventListener('touchstart', handleTouchStart)
        document.removeEventListener('touchmove', handleTouchMove)
        document.removeEventListener('touchend', handleTouchEnd)
    
        document.removeEventListener('mousedown', handleMouseDown)
        document.removeEventListener('mousemove', handleMouseMove)
        document.removeEventListener('mouseup', handleMouseUp)
      }
}