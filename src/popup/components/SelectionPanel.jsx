
import { useState } from 'react'

function SelectionPanel() {
  const [status, setStatus] = useState('idle')


  const handleSelect = async () => {
    setStatus('activating')

    try {
      const response = await chrome.runtime.sendMessage({
        type: 'START_SELECTION'
      })

      if (!response?.success) {
        throw new Error('Background worker did not acknowledge request')
      }

      console.log(response.message)
      setStatus('idle')
    } catch (error) {
      console.error('Selection activation failed:', error)
      setStatus('error')
    }
  }


  const getButtonText = () => {
    if (status === 'activating') return 'Activating...'
    if (status === 'error') return 'Try Again'

    return 'Select Text'
  }

  return (
    <section className="mt-8">
      <h2 className="text-2xl font-bold text-white">
        Copy text from anywhere.
      </h2>

      <p className="text-sm text-slate-400 mt-2 leading-relaxed">
        Select an area on your screen to extract
        embedded text from images and videos.
      </p>

      <div className="mt-6 p-5 rounded-2xl bg-slate-800 border border-slate-700">
        <div className="text-center py-4">
          <div className="text-4xl mb-3">⌗</div>

          <h3 className="text-white font-semibold">
            {status === 'activating'
              ? 'Preparing selection mode...'
              : status === 'error'
                ? 'Something went wrong'
                : 'Ready to extract text?'}
          </h3>

          <p className="text-xs text-slate-400 mt-2">
            {status === 'activating'
              ? 'Please wait...'
              : 'Select an image or video region.'}
          </p>
        </div>

        <button
          onClick={handleSelect}
          disabled={status === 'activating'}
          className="w-full bg-blue-600 hover:bg-blue-500
          disabled:bg-slate-600 disabled:cursor-not-allowed
          text-white font-semibold py-3 rounded-xl
          transition-colors mt-3 cursor-pointer"
        >
          {getButtonText()}
        </button>
      </div>
    </section>
  )
}

export default SelectionPanel
