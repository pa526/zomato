import axios from "axios"
import { useCallback, useEffect, useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { toast } from "react-toastify"

const Home = () => {

  const location = useLocation()
  const [data, setData] = useState([])
  const [likedFoodIds, setLikedFoodIds] = useState([])
  const [saveFoodIds, setSaveFoodIds] = useState([])

  const saveVideo = useCallback((async(foodId) => {
    try {
      const {data} = await axios.post("http://localhost:3000/api/v1/food/save", {foodId}, {withCredentials: true})
      console.log(data)
      if(data.success) {
        toast.success(data.message)
        setSaveFoodIds((currentSavedFoodIds) =>
          data.saveVideo
            ? [...currentSavedFoodIds, foodId]
            : currentSavedFoodIds.filter((savedFoodId) => savedFoodId !== foodId)
        )
      } 
    } catch (error) {
      console.log(error.message);
      toast.error(error.message)
    }
  }), [])

  const getSaveVideos = async() => {
    try {
      const {data} = await axios.get("http://localhost:3000/api/v1/food/get", {withCredentials: true})
      console.log(data)
      if(data.success) {
        setSaveFoodIds(data.saveFood.map((item) => item.food))
      }
    } catch (error) {
      console.log(error.message);
      toast.error(error.message)
    }
  }

  const getUser = async() => {
    try {
      const {data} = await axios.get("http://localhost:3000/api/v1/auth/user", {withCredentials: true})
     
      if(data.success) {
        setLikedFoodIds(data.likedItems.map((item) => item.food))
      }
    } catch (error) {
      console.log(error.message);
      toast.error(error.message)
    }
  }
 
  const likeVideo = useCallback((async(foodId) => {
    try {
      const {data} = await axios.post("http://localhost:3000/api/v1/food/like", {foodId}, {withCredentials: true})
      console.log(data)
      if(data.success) {
        toast.success(data.message)
        setLikedFoodIds((currentLikedFoodIds) =>
          data.likeVideo
            ? [...currentLikedFoodIds, foodId]
            : currentLikedFoodIds.filter((likedFoodId) => likedFoodId !== foodId)
        )
      } 
    } catch (error) {
      console.log(error.message);
      toast.error(error.message)
    }
  }), [likedFoodIds])

  const getVideo = useCallback((async() => {
    try {
      const {data} = await axios.get("http://localhost:3000/api/v1/food/", {withCredentials: true})
      //console.log(data);
      if(data.success) {
        console.log(data)
        setData(data.foodItems)
      } else {
        toast.error(data.message)
      }
    } catch(error) {
      console.log(error)
      toast.error(error.message)
    }
  }), [likedFoodIds])

  const reels = location.pathname === "/saved"
    ? data.filter((item) => saveFoodIds.includes(item._id))
    : data

  useEffect(() => {
    getVideo()
  }, [likedFoodIds])

  useEffect(() => {
    getUser()
    getSaveVideos()
  }, [])

  return (
    <main
      aria-label="Food reels"
      className="h-dvh snap-y snap-mandatory overflow-y-auto bg-black"
    >
      {reels.map((item) => (
        <section
          className="relative h-dvh snap-start snap-always overflow-hidden"
          key={item._id}
        >
          <video
            className="absolute inset-0 size-full object-cover"
            loop
            muted
            playsInline
            autoPlay
            preload="metadata"
            src={item.video}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          <div className="absolute bottom-60 right-5 z-10 flex flex-col items-center gap-3 text-white sm:right-8">
            <button
              type="button"
              aria-label="Like video"
              className="flex size-12 items-center justify-center rounded-full bg-black/35 backdrop-blur-sm"
              onClick = {() => likeVideo(item._id)} 
            >
              <svg
                viewBox="0 0 24 24"
                fill={likedFoodIds.includes(item._id) ? "currentColor" : "none"}
                stroke="currentColor"
                strokeWidth="2"
                className={`size-6 ${likedFoodIds.includes(item._id) ? "text-red-500" : "text-white"}`}
                aria-hidden="true"
              >
                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.9-8.6a5.5 5.5 0 0 0-.1-7.8Z" />
              </svg>
            </button>
            <span className="text-xs font-semibold">{item.likeCount ?? 0}</span>
            <button
              type="button"
              aria-label="Save video"
              className="mt-1 flex size-12 items-center justify-center rounded-full bg-black/35 backdrop-blur-sm transition hover:bg-black/55"
              onClick = {() => saveVideo(item._id)} 
            >
              <svg
                viewBox="0 0 24 24"
                fill={saveFoodIds.includes(item._id) ? "currentColor" : "none"}
                stroke="currentColor"
                strokeWidth="2"
                className="size-6 text-white"
                aria-hidden="true"
              >
                <path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1Z" />
              </svg>
            </button>
          </div>
          <div className="absolute inset-x-0 bottom-20 flex flex-col items-start gap-4 px-5 pb-5 pt-24 text-white sm:px-8">
            <p className="line-clamp-2 max-w-2xl text-sm leading-6">
              {item.description}
            </p>
            <Link
              to={"/food-partner/" + item.foodPartner}
              className="rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              type="button"
            >
              Visit store
            </Link>
          </div>
        </section>
      ))}
      <nav
        aria-label="Reels navigation"
        className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-center gap-8 border-t border-white/10 bg-black/55 px-5 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 text-white backdrop-blur-md"
      >
        <Link to="/" aria-current={location.pathname === "/" ? "page" : undefined} className={`flex min-w-14 flex-col items-center gap-1 text-xs font-medium ${location.pathname === "/" ? "text-white" : "text-white/55 transition hover:text-white"}`}>
          <svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" className="size-6" aria-hidden="true">
            <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V10Z" />
          </svg>
          Home
        </Link>
        <Link to="/saved" aria-current={location.pathname === "/saved" ? "page" : undefined} className={`flex min-w-14 flex-col items-center gap-1 text-xs font-medium ${location.pathname === "/saved" ? "text-white" : "text-white/55 transition hover:text-white"}`}>
          <svg viewBox="0 0 24 24" fill={location.pathname === "/saved" ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" className="size-6" aria-hidden="true">
            <path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1Z" />
          </svg>
          Saved
        </Link>
      </nav>
    </main>
  )
}

export default Home
