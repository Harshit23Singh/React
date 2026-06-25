import { useState, useCallback, useEffect } from 'react'

function App() {
  const [length, setLength] = useState(8)
  const [numberAllowed, setNumberAllowed] = useState(false);

  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState('')
  const [copied, setCopied] = useState(false)

  const passwordGenerator = useCallback(() => {
    let pass = ''
    let str = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'

    if (numberAllowed) {
      str += '0123456789'
    }

    if (charAllowed) {
      str += '!@#$%^&*()_+[]{}|;:,.<>?'
    }

    for (let i = 0; i < length; i++) {
      const charIndex = Math.floor(Math.random() * str.length)
      pass += str.charAt(charIndex)
    }

    setPassword(pass)
  }, [length, numberAllowed, charAllowed])

  const copyPassword = useCallback(() => {
    if (!password) return

    navigator.clipboard.writeText(password)
      .then(() => setCopied(true))
      .catch(() => {})
  }, [password])

  useEffect(() => {
    if (!copied) return

    const timer = window.setTimeout(() => setCopied(false), 1500)
    return () => window.clearTimeout(timer)
  }, [copied])

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.18),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(34,211,238,0.14),transparent_30%),#020617] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md rounded-4xl border border-white/15 bg-white/10 backdrop-blur-xl shadow-[0_40px_80px_rgba(8,15,43,0.35)] p-6 sm:p-8 lg:max-w-lg">
        <h1 className="text-4xl font-semibold text-white text-center mb-8">
          Password Generator
        </h1>

        <div className="mb-6 rounded-3xl border border-white/15 bg-white/10 p-4 shadow-sm backdrop-blur-md transition hover:border-cyan-300/25">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <input
              type="text"
              value={password}
              className="w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-slate-300 outline-none transition focus:border-cyan-300"
              placeholder="Your generated password"
              readOnly
            />
            <button
              type="button"
              className="inline-flex h-12 items-center justify-center rounded-2xl bg-cyan-500/95 px-5 text-sm font-semibold text-white transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-60"
              onClick={copyPassword}
              disabled={!password}
            >
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
        </div>

        <div className="space-y-5 text-sm text-slate-200">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
            <div className="flex items-center justify-between gap-4">
              <label className="font-medium">Length: {length}</label>
              <span className="text-xs text-slate-400">{length} characters</span>
            </div>
            <input
              type="range"
              min={6}
              max={20}
              value={length}
              onChange={(e) => setLength(Number(e.target.value))}
              className="mt-3 w-full accent-cyan-400"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="flex items-center gap-3 rounded-3xl border border-white/10 bg-white/5 px-4 py-4 backdrop-blur-sm transition hover:border-cyan-300/30">
              <input
                type="checkbox"
                checked={numberAllowed}
                onChange={(e) => setNumberAllowed(e.target.checked)}
                className="h-5 w-5 accent-cyan-400"
              />
              <span>Include Numbers</span>
            </label>
            <label className="flex items-center gap-3 rounded-3xl border border-white/10 bg-white/5 px-4 py-4 backdrop-blur-sm transition hover:border-cyan-300/30">
              <input
                type="checkbox"
                checked={charAllowed}
                onChange={(e) => setCharAllowed(e.target.checked)}
                className="h-5 w-5 accent-cyan-400"
              />
              <span>Include Special Characters</span>
            </label>
          </div>
        </div>

        <button
          className="mt-8 w-full rounded-3xl bg-cyan-500/95 py-4 text-base font-semibold text-white shadow-lg transition duration-200 hover:-translate-y-0.5 hover:bg-cyan-400 focus:outline-none focus:ring-4 focus:ring-cyan-300/30"
          onClick={passwordGenerator}
        >
          Generate Password
        </button>
      </div>
    </div>
  )
}

export default App
