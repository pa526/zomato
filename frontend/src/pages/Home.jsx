import axios from "axios"
import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { toast } from "react-toastify"


const Home = () => {

  const [data, setData] = useState([])

  const getVideo = async() => {
    try {
      const {data} = await axios.get("http://localhost:3000/api/v1/food/", {withCredentials: true})
      //console.log(data);
      if(data.success) {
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
