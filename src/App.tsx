import Image from './image.png'
import { useEffect, useRef, useState } from 'react'

function App() {
  const imageElementRef = useRef<HTMLDivElement>(null)
  const firstInputRef = useRef<HTMLDivElement>(null)
  const [capturedImage, setCapturedImage] = useState<string | null>(null)
  
  // State for each div text content
  const [text1, setText1] = useState('Testing ')
  const [text2, setText2] = useState('Testing content')
  const [text3, setText3] = useState('Testing content')
  const [text4, setText4] = useState('Testing content 123')

  const captureImageUsingCanvas = () => {
    if (!imageElementRef.current) return

    const element = imageElementRef.current
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const rect = element.getBoundingClientRect()
    canvas.width = rect.width
    canvas.height = rect.height

    // Set background
    ctx.fillStyle = 'white'
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Get the img element and draw it
    const imgElement = element.querySelector('img') as HTMLImageElement
    if (imgElement && imgElement.complete) {
      const imgRect = imgElement.getBoundingClientRect()
      const relativeX = imgRect.left - rect.left
      const relativeY = imgRect.top - rect.top
      
      ctx.drawImage(imgElement, relativeX, relativeY, imgRect.width, imgRect.height)
      
      // Draw all overlay text elements
      const textOverlays = element.querySelectorAll('div') as NodeListOf<HTMLDivElement>
      textOverlays.forEach((textOverlay) => {
        if (textOverlay) {
          const computedStyle = window.getComputedStyle(textOverlay)
          const textRect = textOverlay.getBoundingClientRect()
          const textX = textRect.left - rect.left
          const textY = textRect.top - rect.top
          
          ctx.fillStyle = computedStyle.color || 'black'
          ctx.font = `${computedStyle.fontSize || '16px'} ${computedStyle.fontFamily || 'Arial'}`
          ctx.fillText(textOverlay.textContent || '', textX, textY + 20)
        }
      })
    }

    // Convert canvas to data URL and set as captured image
    const dataUrl = canvas.toDataURL('image/png')
    setCapturedImage(dataUrl)
  }

  useEffect(() => {
    if (firstInputRef.current) {
      const el = firstInputRef.current
      const isOverflowing =
        el.scrollHeight > el.clientHeight || el.scrollWidth > el.clientWidth;
      console.log(el.clientHeight)
      console.log(el.scrollHeight)
      if (isOverflowing) {
        const aspect = el.scrollHeight / el.clientHeight
        el.style.fontSize = `${parseFloat(window.getComputedStyle(el).fontSize) / aspect}px`
        console.log('Content is overflowing!');
      } else {
        console.log('Content fits within the element.');
      }
    }
  }, [text1])

  return (
    <div className="w-dvw h-dvh flex items-center justify-center flex-col gap-4">
      <div className="flex gap-8 items-start">
        {/* Original Image */}
        <div className="flex flex-col items-center gap-2">
          <h3 className="text-lg font-semibold">Original</h3>
          <div className='relative' id='image' ref={imageElementRef}>
            <img src={Image} alt="image" />
            <div className='absolute top-[16px] left-32 right-5 bottom-[255px] z-10' ref={firstInputRef}>
              {text1}
            </div>
            <div className='absolute top-[50px] left-32 right-5 bottom-[255px] z-10'>
              {text2}
            </div>
            <div className='absolute top-[85px] left-32 right-5 bottom-[255px] z-10'>
              {text3}
            </div>
            <div className='absolute top-[120px] left-10 right-5 bottom-[255px] z-10'>
              {text4}
            </div>
          </div>
        </div>

        {/* Captured Image */}
        {capturedImage && (
          <div className="flex flex-col items-center gap-2">
            <h3 className="text-lg font-semibold">Captured</h3>
            <div className="border-2 border-gray-300 rounded">
              <img src={capturedImage} alt="Captured image" />
            </div>
          </div>
        )}
      </div>

      {/* Input controls for text editing */}
      <div className="w-full max-w-2xl space-y-3">
        <h3 className="text-lg font-semibold text-center">Edit Text Content</h3>
        <div className="grid grid-cols-1 gap-3">
          <div className="flex flex-col gap-1">
            <label htmlFor="text1" className="text-sm font-medium text-gray-700">
              Text 1 (Top):
            </label>
            <input
              id="text1"
              type="text"
              value={text1}
              onChange={(e) => setText1(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter text for first div..."
            />
          </div>
          
          <div className="flex flex-col gap-1">
            <label htmlFor="text2" className="text-sm font-medium text-gray-700">
              Text 2:
            </label>
            <input
              id="text2"
              type="text"
              value={text2}
              onChange={(e) => setText2(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter text for second div..."
            />
          </div>
          
          <div className="flex flex-col gap-1">
            <label htmlFor="text3" className="text-sm font-medium text-gray-700">
              Text 3:
            </label>
            <input
              id="text3"
              type="text"
              value={text3}
              onChange={(e) => setText3(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter text for third div..."
            />
          </div>
          
          <div className="flex flex-col gap-1">
            <label htmlFor="text4" className="text-sm font-medium text-gray-700">
              Text 4 (Bottom):
            </label>
            <input
              id="text4"
              type="text"
              value={text4}
              onChange={(e) => setText4(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter text for fourth div..."
            />
          </div>
        </div>
      </div>

      <div className="flex gap-2">
        <button 
          onClick={captureImageUsingCanvas}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
        >
          Capture Element
        </button>
        {capturedImage && (
          <button 
            onClick={() => setCapturedImage(null)}
            className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
          >
            Clear Capture
          </button>
        )}
      </div>
    </div>
  )
}

export default App
