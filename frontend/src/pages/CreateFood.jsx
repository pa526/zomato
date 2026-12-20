
import axios from "axios";
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { API_URL } from "../config/api";

const CreateFood = () => {
  const navigate = useNavigate()

  const [name, setName] = useState("")
  const [description, setDescription] = useState("")

  const [videoFile, setVideoFile] = useState(null)

  const [videoPreview, setVideoPreview] = useState(null)
  const [isUploading, setIsUploading] = useState(false)

  const createFood = async(e) => {
    e.preventDefault();
    if (isUploading) return
    setIsUploading(true)
    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("description", description);
      formData.append("video", videoFile);

      const {data} = await axios.post(`${API_URL}/api/v1/food/create`, formData, {withCredentials: true});
      console.log(data);
      if(data.success) {
        toast.success(data.message)
        navigate('/')
      } else {
        toast.error(data.message)
      }
    } catch(error) {
      console.log(error.message);
      toast.error(error.message);
    } finally {
      setIsUploading(false)
    }
  }

  const handleVideoPreview = (event) => {
    const selectedVideo = event.target.files?.[0]

    if (!selectedVideo) return

    setVideoFile(selectedVideo) // actual file for backend
    setVideoPreview(URL.createObjectURL(selectedVideo)) // URL only for preview
  }

  return (
    <main className="min-h-dvh bg-[#faf9f7] px-5 py-5 text-neutral-950 sm:px-8 sm:py-7 dark:bg-[#111111] dark:text-white">
      <div className="mx-auto flex min-h-[calc(100dvh-2.5rem)] w-full max-w-6xl flex-col sm:min-h-[calc(100dvh-3.5rem)]">
        <header className="flex items-center justify-between gap-4">
          <span className="text-[1.8rem] font-bold leading-none tracking-[-0.08em] text-[#e23744]">
            SavorLoop
          </span>
          <span className="rounded-full border border-[#e23744]/15 bg-white px-3 py-1.5 text-xs font-medium text-[#bd2937] dark:border-[#ff6573]/20 dark:bg-neutral-900 dark:text-[#ff929b]">
            Restaurant partner
          </span>
        </header>

        <div className="grid flex-1 items-center gap-10 py-10 lg:grid-cols-[1fr_0.9fr] lg:gap-16 lg:py-14">
          <section className="relative hidden min-h-[34rem] overflow-hidden rounded-[2rem] bg-[#fff1ef] p-10 lg:flex lg:flex-col lg:justify-between xl:p-14 dark:bg-[#21191a]">
            <div aria-hidden="true" className="absolute -right-28 -top-28 size-96 rounded-full bg-[#e23744]/10 blur-3xl dark:bg-[#ff6573]/10" />
            <div aria-hidden="true" className="absolute -bottom-36 -left-24 size-80 rounded-full bg-[#ffb7a9]/30 blur-3xl dark:bg-[#5a292d]/30" />

            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#e23744]/15 bg-white/70 px-3 py-1.5 text-xs font-medium text-[#bd2937] dark:border-[#ff6573]/20 dark:bg-black/20 dark:text-[#ff929b]">
                <span className="size-1.5 rounded-full bg-[#e23744] dark:bg-[#ff6573]" />
                Share your signature dish
              </span>
              <h1 className="mt-8 max-w-lg text-4xl font-semibold leading-[1.12] tracking-[-0.045em] xl:text-5xl">
                Give people a taste before they arrive.
              </h1>
              <p className="mt-5 max-w-md text-base leading-7 text-neutral-600 dark:text-neutral-300">
                A short video can make your menu memorable. Add the dish details and let the food do the talking.
              </p>
            </div>

            <div className="relative flex items-center gap-3 border-t border-[#e23744]/10 pt-6 text-sm text-neutral-600 dark:border-white/10 dark:text-neutral-300">
              <span className="flex size-9 items-center justify-center rounded-full bg-white text-[#e23744] dark:bg-white/10 dark:text-[#ff929b]">✦</span>
              <span>Fresh stories from your kitchen.</span>
            </div>
          </section>

          <section className="mx-auto w-full max-w-md">
            <div className="rounded-3xl border border-neutral-200/80 bg-white p-6 shadow-[0_12px_50px_-28px_rgba(0,0,0,0.18)] sm:p-9 dark:border-neutral-800 dark:bg-neutral-900 dark:shadow-black/20">
              <div className="mb-8">
                <p className="mb-3 text-sm font-medium text-[#e23744] dark:text-[#ff6573]">Create a food post</p>
                <h2 className="text-2xl font-semibold tracking-tight">What&apos;s cooking?</h2>
                <p className="mt-2 text-sm leading-6 text-neutral-500 dark:text-neutral-400">Add a dish your customers will want to try.</p>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="mb-2 block text-sm font-medium text-neutral-700 dark:text-neutral-300" htmlFor="food-name">Dish name</label>
                  <input
                    className="w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-neutral-400 focus:border-[#e23744] focus:ring-4 focus:ring-[#e23744]/10 dark:border-neutral-700 dark:bg-neutral-950 dark:placeholder:text-neutral-500 dark:focus:border-[#ff6573] dark:focus:ring-[#ff6573]/10"
                    id="food-name"
                    name="name"
                    placeholder="e.g. Truffle mushroom pasta"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-neutral-700 dark:text-neutral-300" htmlFor="food-description">Description</label>
                  <textarea
                    className="min-h-28 w-full resize-none rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-neutral-400 focus:border-[#e23744] focus:ring-4 focus:ring-[#e23744]/10 dark:border-neutral-700 dark:bg-neutral-950 dark:placeholder:text-neutral-500 dark:focus:border-[#ff6573] dark:focus:ring-[#ff6573]/10"
                    id="food-description"
                    name="description"
                    placeholder="Tell customers what makes this dish special..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>

                <div>
                  <p className="mb-2 text-sm font-medium text-neutral-700 dark:text-neutral-300">Dish video</p>
                  {videoPreview ? (
                    <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-950 shadow-sm dark:border-neutral-700">
                      <video
                        className="aspect-[9/14] w-full object-cover sm:aspect-video"
                        controls
                        muted
                        playsInline
                        src={videoPreview}
                      />
                      <label className="flex cursor-pointer items-center justify-center gap-2 border-t border-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/10" htmlFor="food-video">
                        <span>↻</span>
                        Choose a different video
                      </label>
                    </div>
                  ) : (
                    <label className="group flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-[#e23744]/35 bg-[#fff8f7] px-5 py-8 text-center transition hover:border-[#e23744] hover:bg-[#fff1ef] dark:border-[#ff6573]/35 dark:bg-[#21191a] dark:hover:border-[#ff6573] dark:hover:bg-[#2a1b1d]" htmlFor="food-video">
                      <span className="flex size-11 items-center justify-center rounded-full bg-white text-lg text-[#e23744] shadow-sm transition group-hover:scale-105 dark:bg-neutral-900 dark:text-[#ff929b]">↑</span>
                      <span className="mt-3 text-sm font-semibold text-neutral-800 dark:text-white">Upload a video</span>
                      <span className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">MP4, MOV or WebM</span>
                    </label>
                  )}
                  <input className="sr-only" id="food-video" name="video" type="file" accept="video/*" onChange={handleVideoPreview} />
                </div>
              </div>

              <button
                aria-busy={isUploading}
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-[#e23744] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#c92d3a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e23744] disabled:cursor-not-allowed disabled:opacity-70 dark:bg-[#e94b58] dark:hover:bg-[#f05b67]"
                disabled={isUploading}
                onClick={createFood}
                type="button"
              >
                {isUploading && <span aria-hidden="true" className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />}
                {isUploading ? 'Uploading...' : 'Publish food post'}
              </button>
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}

export default CreateFood
