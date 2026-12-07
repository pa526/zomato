import axios from "axios"
import { useEffect, useState } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { toast } from "react-toastify"

const Home = () => {

  const location = useLocation()
  const navigate = useNavigate()
  const selectedVideo = new URLSearchParams(location.search).get("video")
  const [data, setData] = useState([])
  const [likedFoodIds, setLikedFoodIds] = useState([])
  const [saveFoodIds, setSaveFoodIds] = useState([])
  const [isSavedLoading, setIsSavedLoading] = useState(true)
  const [isSavingFood, setIsSavingFood] = useState(false)
  const [activeCommentFood, setActiveCommentFood] = useState(null)
  const [comments, setComments] = useState([])
  const [commentText, setCommentText] = useState("")
  const [isCommentsLoading, setIsCommentsLoading] = useState(false)
  const [isPostingComment, setIsPostingComment] = useState(false)

  const saveVideo = async(foodId) => {
    setIsSavingFood(true)
    try {
      const {data} = await axios.post("http://localhost:3000/api/v1/food/save", {foodId}, {withCredentials: true})
      //console.log(data)
      if(data.success) {
        toast.success(data.message)
        const wasSaved = Boolean(data.saveVideo)

        setSaveFoodIds((currentSavedFoodIds) =>
          wasSaved
            ? currentSavedFoodIds.includes(String(foodId))
              ? currentSavedFoodIds
              : [...currentSavedFoodIds, String(foodId)]
            : currentSavedFoodIds.filter((savedFoodId) => savedFoodId !== String(foodId))
        )
        setData((currentFoodItems) =>
          currentFoodItems.map((item) =>
            item._id === foodId
              ? { ...item, saveCount: Math.max(0, (item.saveCount ?? 0) + (wasSaved ? 1 : -1)) }
              : item
          )
        )
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      console.log(error.message);
      toast.error(error.message)
    } finally {
      setIsSavingFood(false)
    }
  }

  const logout = async() => {
    try {
      const { data } = await axios.get("http://localhost:3000/api/v1/auth/user/logout", { withCredentials: true })
      if (data.success) {
        navigate("/user/login", { replace: true })
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message)
    }
  }

  const getSaveVideos = async() => {
    setIsSavedLoading(true)
    try {
      const {data} = await axios.get("http://localhost:3000/api/v1/food/get", {withCredentials: true})
      //console.log(data)
      if(data.success) {
        setSaveFoodIds(
          data.saveFood.map((item) => String(item.food?._id ?? item.food))
        )
      }
    } catch (error) {
      console.log(error.message);
      toast.error(error.message)
    } finally {
      setIsSavedLoading(false)
    }
  }

  const getUser = async() => {
    try {
      const {data} = await axios.get("http://localhost:3000/api/v1/auth/user", {withCredentials: true})
     
      if(data.success) {
        setLikedFoodIds(data.likedItems.map((item) => String(item.food)))
      }
    } catch (error) {
      console.log(error.message);
      toast.error(error.message)
    }
  }
 
  const likeVideo = async(foodId) => {
    try {
      const {data} = await axios.post("http://localhost:3000/api/v1/food/like", {foodId}, {withCredentials: true})
      //console.log(data)
      if(data.success) {
        toast.success(data.message)
        const wasLiked = Boolean(data.likeVideo)

        setLikedFoodIds((currentLikedFoodIds) =>
          wasLiked
            ? currentLikedFoodIds.includes(String(foodId))
              ? currentLikedFoodIds
              : [...currentLikedFoodIds, String(foodId)]
            : currentLikedFoodIds.filter((likedFoodId) => likedFoodId !== String(foodId))
        )
        setData((currentFoodItems) =>
          currentFoodItems.map((item) =>
            String(item._id) === String(foodId)
              ? { ...item, likeCount: Math.max(0, (item.likeCount ?? 0) + (wasLiked ? 1 : -1)) }
              : item
          )
        )
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      console.log(error.message);
      toast.error(error.message)
    }
  }

  const openComments = async(foodId) => {
    setActiveCommentFood(foodId)
    setComments([])
    setIsCommentsLoading(true)
    try {
      const { data } = await axios.get(`http://localhost:3000/api/v1/food/${foodId}/comments`, { withCredentials: true })
      if (data.success) setComments(data.comments)
    } catch (error) {
      toast.error(error.response?.data?.message || error.message)
    } finally {
      setIsCommentsLoading(false)
    }
  }

  const addComment = async(event) => {
    event.preventDefault()
    const content = commentText.trim()
    if (!content || !activeCommentFood) return

    setIsPostingComment(true)
    try {
      const { data: response } = await axios.post(
        "http://localhost:3000/api/v1/food/comment",
        { foodId: activeCommentFood, content },
        { withCredentials: true }
      )
      if (response.success) {
        setComments((currentComments) => [response.comment, ...currentComments])
        setCommentText("")
        setData((currentFoodItems) => currentFoodItems.map((item) =>
          String(item._id) === String(activeCommentFood)
            ? { ...item, commentCount: (item.commentCount ?? 0) + 1 }
            : item
        ))
      } else {
        toast.error(response.message)
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message)
    } finally {
      setIsPostingComment(false)
    }
  }

  const getVideo = async() => {
    try {
      const {data} = await axios.get("http://localhost:3000/api/v1/food/", {withCredentials: true})
      //console.log(data);
      if(data.success) {
        //console.log(data)
        setData(data.foodItems)
      } else {
        toast.error(data.message)
      }
    } catch(error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  const isSavedPage = location.pathname === "/saved"
  const savedReels = saveFoodIds
    .map((foodId) => data.find((item) => String(item._id) === foodId))
    .filter(Boolean)
  const reels = isSavedPage ? savedReels : data
  const showSavedLoader = isSavedPage && (isSavedLoading || isSavingFood)

  useEffect(() => {
    getVideo()
  }, [])

  useEffect(() => {
    getUser()
    getSaveVideos()
  }, [])

  useEffect(() => {
    if (!selectedVideo || data.length === 0) return

    const selectedFood = data.find((item) => item.video === selectedVideo)
    document.getElementById(`food-video-${selectedFood?._id}`)?.scrollIntoView({ block: "start" })
  }, [data, selectedVideo])

  return (
    <main
      aria-label="Food reels"
      className="h-dvh snap-y snap-mandatory overflow-y-auto bg-black"
    >
      {showSavedLoader ? (
        <div className="flex h-dvh flex-col items-center justify-center gap-4 px-6 text-center text-white">
          <div
            aria-label="Loading saved videos"
            className="size-10 animate-spin rounded-full border-4 border-white/25 border-t-white"
            role="status"
          />
          <p className="text-sm text-white/75">Loading saved videos...</p>
        </div>
      ) : isSavedPage && reels.length === 0 ? (
        <div className="flex h-dvh flex-col items-center justify-center gap-3 px-6 pb-20 text-center text-white">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-14 text-white/60" aria-hidden="true">
            <path d="M6 3h12a1 1 0 0 1 1-1v17l-7-4-7 4V4a1 1 0 0 1 1-1Z" />
          </svg>
          <h1 className="text-xl font-semibold">No saved videos yet</h1>
          <p className="max-w-xs text-sm text-white/65">Videos you save will appear here.</p>
          <Link to="/" className="mt-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold transition hover:bg-blue-700">
            Explore videos
          </Link>
        </div>
      ) : reels.map((item) => (
        <section
          id={`food-video-${item._id}`}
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
                fill={likedFoodIds.includes(String(item._id)) ? "currentColor" : "none"}
                stroke="currentColor"
                strokeWidth="2"
                className={`size-6 ${likedFoodIds.includes(String(item._id)) ? "text-red-500" : "text-white"}`}
                aria-hidden="true"
              >
                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.9-8.6a5.5 5.5 0 0 0-.1-7.8Z" />
              </svg>
            </button>
            <span className="text-xs font-semibold">{item.likeCount ?? 0}</span>
            <button
              type="button"
              aria-label="View comments"
              className="mt-1 flex size-12 items-center justify-center rounded-full bg-black/35 backdrop-blur-sm transition hover:bg-black/55"
              onClick={() => openComments(item._id)}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-6 text-white" aria-hidden="true">
                <path d="M21 11.5a8.4 8.4 0 0 1-9 8.5 9.7 9.7 0 0 1-4.2-1L3 20l1.3-3.8A8.3 8.3 0 0 1 3 11.5 8.4 8.4 0 0 1 12 3a8.4 8.4 0 0 1 9 8.5Z" />
              </svg>
            </button>
            <span className="text-xs font-semibold">{item.commentCount ?? 0}</span>
            <button
              type="button"
              aria-label="Save video"
              className="mt-1 flex size-12 items-center justify-center rounded-full bg-black/35 backdrop-blur-sm transition hover:bg-black/55"
              onClick = {() => saveVideo(item._id)} 
            >
              <svg
                viewBox="0 0 24 24"
                fill={saveFoodIds.includes(String(item._id)) ? "currentColor" : "none"}
                stroke="currentColor"
                strokeWidth="2"
                className="size-6 text-white"
                aria-hidden="true"
              >
                <path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1Z" />
              </svg>
            </button>
            <span className="text-xs font-semibold">{item.saveCount ?? 0}</span>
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
        <Link to="/create-food" aria-current={location.pathname === "/create-food" ? "page" : undefined} className={`flex min-w-14 flex-col items-center gap-1 text-xs font-medium ${location.pathname === "/create-food" ? "text-white" : "text-white/55 transition hover:text-white"}`}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-6" aria-hidden="true">
            <path d="M12 5v14M5 12h14" />
          </svg>
          Create
        </Link>
        <button type="button" onClick={logout} className="flex min-w-14 flex-col items-center gap-1 text-xs font-medium text-white/55 transition hover:text-white">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-6" aria-hidden="true">
            <path d="M10 17l5-5-5-5M15 12H3M21 19V5a2 2 0 0 0-2-2h-5" />
          </svg>
          Logout
        </button>
      </nav>
      {activeCommentFood && (
        <div className="fixed inset-0 z-40 flex items-end bg-black/60" onClick={() => setActiveCommentFood(null)}>
          <section
            aria-label="Comments"
            className="flex max-h-[75dvh] w-full flex-col rounded-t-3xl bg-white text-neutral-900 dark:bg-neutral-900 dark:text-white"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-4 dark:border-neutral-700">
              <h2 className="text-base font-semibold">Comments</h2>
              <button type="button" aria-label="Close comments" className="text-2xl leading-none text-neutral-500" onClick={() => setActiveCommentFood(null)}>×</button>
            </div>
            <div className="min-h-28 flex-1 overflow-y-auto px-5 py-4">
              {isCommentsLoading ? (
                <p className="text-sm text-neutral-500">Loading comments...</p>
              ) : comments.length === 0 ? (
                <p className="text-sm text-neutral-500">No comments yet. Start the conversation.</p>
              ) : (
                comments.map((comment) => (
                  <article key={comment._id} className="mb-4 last:mb-0">
                    <p className="text-sm font-semibold">{comment.user?.fullName || "Food lover"}</p>
                    <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-300">{comment.content}</p>
                  </article>
                ))
              )}
            </div>
            <form className="flex gap-2 border-t border-neutral-200 p-4 dark:border-neutral-700" onSubmit={addComment}>
              <input
                type="text"
                value={commentText}
                maxLength="500"
                onChange={(event) => setCommentText(event.target.value)}
                placeholder="Add a comment..."
                className="min-w-0 flex-1 rounded-full border border-neutral-300 bg-transparent px-4 py-2 text-sm outline-none focus:border-blue-500 dark:border-neutral-600"
              />
              <button type="submit" disabled={!commentText.trim() || isPostingComment} className="rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50">
                {isPostingComment ? "Posting" : "Post"}
              </button>
            </form>
          </section>
        </div>
      )}
    </main>
  )
}

export default Home
