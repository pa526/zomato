import ReelFooter from "../components/ReelFooter"

const Saved = () => {

  const saveFood = async() => {
    
  }

  return (
    <main aria-label="Saved food reels" className="h-dvh snap-y snap-mandatory overflow-y-auto bg-black">
      <section className="relative flex h-dvh snap-start snap-always items-center justify-center overflow-hidden bg-gradient-to-br from-neutral-950 via-neutral-900 to-[#341116] px-6 text-center text-white">
        <div aria-hidden="true" className="absolute -top-24 right-0 size-72 rounded-full bg-[#e23744]/25 blur-3xl" />
        <div className="relative max-w-xs">
          <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-white/10">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="size-8" aria-hidden="true">
              <path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1Z" />
            </svg>
          </div>
          <h1 className="mt-5 text-2xl font-semibold">Saved reels</h1>
          <p className="mt-2 text-sm leading-6 text-white/65">Reels you save will appear here.</p>
        </div>
        <ReelFooter activePage="saved" />
      </section>
    </main>
  )
}

export default Saved
