import axios from "axios"
import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { toast } from "react-toastify"


const Profile = () => {
    const {profile} = useParams()
    const [foodPartnerProfile, setFoodPartnerProfile] = useState({
        name: "",
        contact: 0,
        email: "",
        password: "",
        address: ""
    });

    const getProfile = async() => {
        try {
            const {data} = await axios.get(`http://localhost:3000/api/v1/food-partner/${profile}`, {withCredentials: true})
            console.log(data)
            if(data.success) {
                setFoodPartnerProfile(data.message)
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
    <main className="min-h-dvh bg-[#faf9f7] text-neutral-950 dark:bg-[#111111] dark:text-white">
      <div className="mx-auto min-h-dvh w-full max-w-lg bg-white shadow-sm dark:bg-neutral-900">
        <section className="border-b border-neutral-200 bg-white px-5 pb-5 pt-6 sm:px-7 dark:border-neutral-800 dark:bg-neutral-900">
          <div className="flex items-center gap-4">
            <div className="flex size-20 shrink-0 items-center justify-center rounded-full border border-[#e23744]/20 bg-[#fff1ef] text-2xl font-semibold text-[#bd2937] dark:border-[#ff6573]/20 dark:bg-[#21191a] dark:text-[#ff929b]">
              S
            </div>
            <div className="min-w-0 flex-1 space-y-2">
              <div className="rounded-md border border-neutral-200 bg-white px-3 py-2 text-right text-sm font-medium dark:border-neutral-700 dark:bg-neutral-950">
                {foodPartnerProfile.name}
              </div>
              <div className="rounded-md border border-neutral-200 bg-white px-3 py-2 text-right text-sm text-neutral-600 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-300">
                {foodPartnerProfile.address}
              </div>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 text-center">
            <div className="rounded-xl border border-neutral-200 bg-[#faf9f7] px-2 py-3 dark:border-neutral-800 dark:bg-neutral-950">
              <p className="text-xs text-neutral-500 dark:text-neutral-400">Total meals</p>
              <p className="mt-1 text-lg font-semibold text-[#e23744] dark:text-[#ff6573]">43</p>
            </div>
            <div className="rounded-xl border border-neutral-200 bg-[#faf9f7] px-2 py-3 dark:border-neutral-800 dark:bg-neutral-950">
              <p className="text-xs text-neutral-500 dark:text-neutral-400">Customers served</p>
              <p className="mt-1 text-lg font-semibold text-[#e23744] dark:text-[#ff6573]">15K</p>
            </div>
          </div>
          <div className="mt-4 h-px bg-neutral-200 dark:bg-neutral-800" />
        </section>

        <section aria-label="Food videos" className="grid grid-cols-3 gap-px bg-neutral-200 dark:bg-neutral-800">
          {Array.from({ length: 12 }, (_, index) => (
            <div
              className="flex aspect-[3/4] items-center justify-center bg-neutral-100 p-3 dark:bg-neutral-950"
              key={index}
            >
              <span className="rounded-md border border-[#e23744]/20 bg-white px-2 py-1 text-xs text-[#bd2937] dark:border-[#ff6573]/20 dark:bg-neutral-900 dark:text-[#ff929b]">
                Video
              </span>
            </div>
          ))}
        </section>
      </div>
    </main>
  )
}

export default Profile
