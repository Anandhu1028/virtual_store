import { ArrowRight, Mouse, Keyboard } from 'lucide-react'

export default function WelcomeScreen({ onEnter }) {
  return (
    <div className="absolute inset-0 z-30 flex items-center justify-center bg-black/35 backdrop-blur-sm">

      <div className="mx-4 w-full max-w-xl rounded-3xl bg-[#faf9f6] px-8 py-12 text-center shadow-2xl md:px-12">

        <p className="mb-6 text-[10px] font-medium tracking-[0.3em] text-neutral-500">
          THE VIRTUAL SHOPPING EXPERIENCE
        </p>

        <h1 className="text-3xl font-semibold tracking-[0.15em] text-neutral-900 md:text-5xl">
          STYLEVERSE
        </h1>

        <p className="mt-4 text-lg text-neutral-600">
          Your style. Your space. Your way.
        </p>

        <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-neutral-500">
          Step inside our virtual fashion store.
          Discover new collections and explore
          fashion in a whole new dimension.
        </p>

        <button
          id="enter-store"
          onClick={onEnter}
          className="mt-8 inline-flex items-center gap-4 rounded-xl bg-neutral-900 px-8 py-4 text-sm font-medium text-white transition hover:bg-neutral-700"
        >
          Enter the store
          <ArrowRight size={18} />
        </button>

        <div className="mt-10 flex justify-center gap-8 border-t border-neutral-200 pt-6">

          <div className="flex items-center gap-2 text-xs text-neutral-500">
            <Keyboard size={18} />
            WASD to walk
          </div>

          <div className="flex items-center gap-2 text-xs text-neutral-500">
            <Mouse size={18} />
            Mouse to look
          </div>

        </div>

      </div>
    </div>
  )
}