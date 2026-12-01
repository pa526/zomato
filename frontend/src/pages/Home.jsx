import axios from "axios"
import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { toast } from "react-toastify"


const Home = () => {

  const [data, setData] = useState([])
  const [likedFoodIds, setLikedFoodIds] = useState([])

  const getUser = async() => {
    try {
      const {data} = await axios.get("http://localhost:3000/api/v1/auth/user", {withCredentials: true})
      console.log(data)
      if(data.success) {
        setLikedFoodIds(data.likedItems.map((item) => item.food))
      }
    } catch (error) {
      console.log(error.message);
      toast.error(error.message)
    }
  }
 
  const likeVideo = async(foodId) => {
    console.log("video liked")
    try {
      const {data} = await axios.post("http://localhost:3000/api/v1/food/like", {foodId}, {withCredentials: true})
      console.log(data)
      if(data.success) {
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
  }

  const getVideo = async() => {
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
  }

  useEffect(() => {
    getVideo()
  }, [likedFoodIds])

  useEffect(() => {
    getUser()
  }, [])

  return (
    <main
      aria-label="Food reels"
      className="h-dvh snap-y snap-mandatory overflow-y-auto bg-black"
    >
      {data.map((item) => (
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
          <div className="absolute bottom-32 right-5 z-10 flex flex-col items-center gap-1 text-white sm:right-8">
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
          </div>
          <div className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-4 px-5 pb-[max(2rem,env(safe-area-inset-bottom))] pt-24 text-white sm:px-8">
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
    </main>
  )
}

export default Home
