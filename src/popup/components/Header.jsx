
function Header() {
  return (
    <header className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="bg-blue-600 p-2.5 rounded-xl">
          <span className="text-white text-xl">▣</span>
        </div>

        <div>
          <h1 className="text-lg font-bold text-white">
            VideoText
          </h1>
          <p className="text-xs text-slate-400">
            OCR Extension
          </p>
        </div>
      </div>

      <button
        className="text-slate-400 hover:text-white transition"
        title="Settings"
      >
        ⚙
      </button>
    </header>
  )
}

export default Header
