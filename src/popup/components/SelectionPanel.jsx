
function SelectionPanel() {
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
            Ready to extract text?
          </h3>

          <p className="text-xs text-slate-400 mt-2">
            Select an image or video region.
          </p>
        </div>

        <button
          className="w-full bg-blue-600 hover:bg-blue-500
          text-white font-semibold py-3 rounded-xl
          transition-colors mt-3"
        >
          Select Text
        </button>
      </div>
    </section>
  )
}

export default SelectionPanel
