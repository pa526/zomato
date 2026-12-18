import axios from "axios"
import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { toast } from "react-toastify"
import { API_URL } from "../config/api"


const Profile = () => {
    const {id} = useParams()
    const navigate = useNavigate()
    const [foodPartnerProfile, setFoodPartnerProfile] = useState(null);
    const [videos, setVideos] = useState([]);

    const getProfile = async() => {
        try {
            const {data} = await axios.get(`${API_URL}/api/v1/food-partner/${id}`, {withCredentials: true})
            //console.log(data)
            if(data.success) {
                setFoodPartnerProfile(data.message[0])
                setVideos(data.message.map((foodItem) => foodItem.video))
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message);
        }
    }

    useEffect(() => {
        getProfile()
    }, [])
  return (
    <main className="min-h-dvh overflow-hidden bg-[#faf9f7] text-neutral-950 dark:bg-[#111111] dark:text-white">
      <div className="mx-auto w-full max-w-6xl px-5 py-5 sm:px-8 sm:py-7">
        <section className="relative overflow-hidden rounded-[2rem] border border-[#e23744]/10 bg-white p-6 shadow-[0_18px_60px_-36px_rgba(75,18,22,0.3)] sm:p-8 dark:border-white/10 dark:bg-neutral-900 dark:shadow-black/20">
          <div aria-hidden="true" className="absolute -right-24 -top-24 size-72 rounded-full bg-[#e23744]/10 blur-3xl dark:bg-[#ff6573]/10" />
          <div aria-hidden="true" className="absolute -bottom-32 left-1/4 size-64 rounded-full bg-[#ffb7a9]/35 blur-3xl dark:bg-[#5a292d]/30" />

          <div className="relative">
            <div className="flex items-center gap-2 text-sm font-medium text-[#bd2937] dark:text-[#ff929b]">
              <span className="size-2 rounded-full bg-[#e23744] dark:bg-[#ff6573]" />
              Restaurant partner
            </div>

            <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex min-w-0 items-center gap-4 sm:gap-5">
                <img
                  src={`https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(foodPartnerProfile?.name || "Food Partner")}`}
                  alt={`${foodPartnerProfile?.name || "Food partner"} profile`}
                  className="size-20 shrink-0 rounded-2xl border-2 border-white bg-[#fff1ef] object-cover shadow-lg shadow-[#e23744]/10 ring-1 ring-[#e23744]/15 dark:border-neutral-900 dark:bg-[#21191a] dark:ring-[#ff6573]/20"
                />
                <div className="min-w-0">
                  <h1 className="truncate text-2xl font-semibold tracking-[-0.035em] sm:text-3xl">
                    {foodPartnerProfile?.name}
                  </h1>
                  <p className="mt-2 flex items-start gap-2 text-sm leading-6 text-neutral-500 dark:text-neutral-400">
                    <span className="mt-1 text-[#e23744] dark:text-[#ff6573]">•</span>
                    <span>{foodPartnerProfile?.address}</span>
                  </p>
                </div>
              </div>
              <p className="rounded-full border border-[#e23744]/15 bg-[#fff1ef] px-4 py-2 text-sm font-medium text-[#bd2937] dark:border-[#ff6573]/20 dark:bg-[#21191a] dark:text-[#ff929b]">
                {videos.length} food videos
              </p>
            </div>

            <div className="mt-8 grid max-w-xl grid-cols-2 gap-3">
              <div className="rounded-2xl border border-neutral-200/80 bg-white/70 px-4 py-4 backdrop-blur-sm dark:border-neutral-700/70 dark:bg-neutral-950/50">
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-neutral-500 dark:text-neutral-400">Total meals</p>
                <p className="mt-2 text-2xl font-semibold tracking-tight text-[#e23744] dark:text-[#ff6573]">{foodPartnerProfile?.totalMeals}</p>
              </div>
              <div className="rounded-2xl border border-neutral-200/80 bg-white/70 px-4 py-4 backdrop-blur-sm dark:border-neutral-700/70 dark:bg-neutral-950/50">
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-neutral-500 dark:text-neutral-400">Customers served</p>
                <p className="mt-2 text-2xl font-semibold tracking-tight text-[#e23744] dark:text-[#ff6573]">15K</p>
              </div>
            </div>
          </div>
        </section>

        <section aria-label="Food videos" className="mt-8">
          <div className="mb-4 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-[#e23744] dark:text-[#ff6573]">Menu in motion</p>
              <h2 className="mt-1 text-xl font-semibold tracking-tight">Food videos</h2>
            </div>
            <p className="hidden text-sm text-neutral-500 sm:block dark:text-neutral-400">Hover to preview</p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
            {videos.map((video, index) => (
              <button
                key={video || index}
                type="button"
                onClick={() => navigate(`/?video=${encodeURIComponent(video)}`)}
                className="group relative aspect-[3/4] overflow-hidden rounded-2xl bg-neutral-200 text-left shadow-sm ring-1 ring-black/5 dark:bg-neutral-800 dark:ring-white/10"
                aria-label="Watch this video on home"
              >
                <video
                  src={video}
                  muted
                  autoPlay
                  className="size-full object-cover transition duration-500 group-hover:scale-105"
                  onMouseEnter={(event) => event.currentTarget.play()}
                  onMouseLeave={(event) => event.currentTarget.pause()}
                />
                <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent p-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-xs font-medium text-neutral-800 opacity-0 shadow-sm transition group-hover:opacity-100">
                    <span className="text-[9px]">▶</span> Playing
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}

export default Profile
