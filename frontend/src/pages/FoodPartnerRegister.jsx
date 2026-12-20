import axios from 'axios'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { API_URL } from '../config/api'

function FoodPartnerRegister() {
  const navigate = useNavigate()
  const [foodPartner, setFoodPartner] = useState({
    name: "",
    email: "",
    password: "",
    address: "",
    contact: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (isSubmitting) return
    setIsSubmitting(true)
    try {
      const {data} = await axios.post(`${API_URL}/api/v1/auth/food-partner/register`, foodPartner, {withCredentials: true});
      
      if(data.success) {
        toast.success(data.message)
        navigate('/create-food')
      } else {
        toast.error(data.message)
      }

    } catch(error) {  
      console.log(error.message);
      toast.error(error.message);
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="min-h-dvh bg-[#faf9f7] text-neutral-950 dark:bg-[#111111] dark:text-white">
      <div className="mx-auto flex min-h-dvh w-full max-w-7xl flex-col px-5 py-5 sm:px-8 sm:py-7">
        <header className="flex items-center justify-between gap-4">
          <Link
            aria-label="SavorLoop home"
            className="text-[1.8rem] font-bold leading-none tracking-[-0.08em] text-[#e23744]"
            to="/user/login"
          >
            SavorLoop
          </Link>
          <nav
            aria-label="Account type"
            className="flex items-center gap-1 rounded-full border border-neutral-200 bg-white p-1 text-sm dark:border-neutral-800 dark:bg-neutral-900"
          >
            <Link
              className="rounded-full px-3 py-2 text-neutral-500 transition hover:text-neutral-900 sm:px-4 dark:text-neutral-400 dark:hover:text-white"
              to="/user/register"
            >
              Diner
            </Link>
            <Link
              aria-current="page"
              className="rounded-full bg-neutral-100 px-3 py-2 font-medium text-neutral-950 transition sm:px-4 dark:bg-neutral-800 dark:text-white"
              to="/food-partner/register"
            >
              Restaurant
            </Link>
          </nav>
        </header>

        <div className="grid flex-1 items-center gap-10 py-10 lg:grid-cols-2 lg:gap-16 lg:py-14">
          <section className="relative hidden min-h-[34rem] overflow-hidden rounded-[2rem] bg-[#fff1ef] p-10 dark:bg-[#21191a] lg:flex lg:flex-col lg:justify-between xl:p-14">
            <div
              aria-hidden="true"
              className="absolute -right-28 -top-28 size-96 rounded-full bg-[#e23744]/10 blur-3xl dark:bg-[#ff6573]/10"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-36 -left-24 size-80 rounded-full bg-[#ffb7a9]/30 blur-3xl dark:bg-[#5a292d]/30"
            />
            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#e23744]/15 bg-white/70 px-3 py-1.5 text-xs font-medium text-[#bd2937] dark:border-[#ff6573]/20 dark:bg-black/20 dark:text-[#ff929b]">
                <span className="size-1.5 rounded-full bg-[#e23744] dark:bg-[#ff6573]" />
                For restaurant partners
              </span>
              <h1 className="mt-8 max-w-lg text-4xl font-semibold leading-[1.12] tracking-[-0.045em] text-neutral-950 dark:text-white xl:text-5xl">
                More than a meal. A way to grow.
              </h1>
              <p className="mt-5 max-w-md text-base leading-7 text-neutral-600 dark:text-neutral-300">
                Meet new customers, share what you make, and bring more people
                to your table.
              </p>
            </div>
            <div className="relative flex items-center gap-3 border-t border-[#e23744]/10 pt-6 text-sm text-neutral-600 dark:border-white/10 dark:text-neutral-300">
              <span className="flex size-9 items-center justify-center rounded-full bg-white text-base dark:bg-white/10">
                ↗
              </span>
              <span>Your next regular is out there.</span>
            </div>
          </section>

          <section className="mx-auto w-full max-w-md">
            <div className="rounded-3xl border border-neutral-200/80 bg-white p-6 shadow-[0_12px_50px_-28px_rgba(0,0,0,0.18)] sm:p-9 dark:border-neutral-800 dark:bg-neutral-900 dark:shadow-black/20">
              <div className="mb-8">
                <p className="mb-3 text-sm font-medium text-[#e23744] dark:text-[#ff6573]">
                  Restaurant partner
                </p>
                <h2 className="text-2xl font-semibold tracking-tight text-neutral-950 dark:text-white">
                  Grow with SavorLoop
                </h2>
                <p className="mt-2 text-sm leading-6 text-neutral-500 dark:text-neutral-400">
                  Set up your restaurant partner account.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label
                    className="mb-2 block text-sm font-medium text-neutral-700 dark:text-neutral-300"
                    htmlFor="address"
                  >
                    Address
                  </label>
                  <input
                    autoComplete="street-address"
                    className="w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-950 outline-none transition placeholder:text-neutral-400 focus:border-[#e23744] focus:ring-4 focus:ring-[#e23744]/10 dark:border-neutral-700 dark:bg-neutral-950 dark:text-white dark:placeholder:text-neutral-500 dark:focus:border-[#ff6573] dark:focus:ring-[#ff6573]/10"
                    id="address"
                    name="address"
                    placeholder="Street, city, postal code"
                    required
                    type="text"
                    value={foodPartner.address}
                    onChange={(e) => setFoodPartner({...foodPartner, address: e.target.value})}
                  />
                </div>
                <div>
                  <label
                    className="mb-2 block text-sm font-medium text-neutral-700 dark:text-neutral-300"
                    htmlFor="ownerName"
                  >
                    Your name
                  </label>
                  <input
                    autoComplete="name"
                    className="w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-950 outline-none transition placeholder:text-neutral-400 focus:border-[#e23744] focus:ring-4 focus:ring-[#e23744]/10 dark:border-neutral-700 dark:bg-neutral-950 dark:text-white dark:placeholder:text-neutral-500 dark:focus:border-[#ff6573] dark:focus:ring-[#ff6573]/10"
                    id="ownerName"
                    name="ownerName"
                    placeholder="Owner or manager name"
                    required
                    type="text"
                    value={foodPartner.name}
                    onChange={(e) => setFoodPartner({...foodPartner, name: e.target.value})}
                  />
                </div>
                <div>
                  <label
                    className="mb-2 block text-sm font-medium text-neutral-700 dark:text-neutral-300"
                    htmlFor="email"
                  >
                    Work email
                  </label>
                  <input
                    autoComplete="email"
                    className="w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-950 outline-none transition placeholder:text-neutral-400 focus:border-[#e23744] focus:ring-4 focus:ring-[#e23744]/10 dark:border-neutral-700 dark:bg-neutral-950 dark:text-white dark:placeholder:text-neutral-500 dark:focus:border-[#ff6573] dark:focus:ring-[#ff6573]/10"
                    id="email"
                    name="email"
                    placeholder="you@restaurant.com"
                    required
                    type="email"
                    value={foodPartner.email}
                    onChange={(e) => setFoodPartner({...foodPartner, email: e.target.value})}
                  />
                </div>
                <div>
                  <label
                    className="mb-2 block text-sm font-medium text-neutral-700 dark:text-neutral-300"
                    htmlFor="phone"
                  >
                    Contact
                  </label>
                  <input
                    autoComplete="tel"
                    className="w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-950 outline-none transition placeholder:text-neutral-400 focus:border-[#e23744] focus:ring-4 focus:ring-[#e23744]/10 dark:border-neutral-700 dark:bg-neutral-950 dark:text-white dark:placeholder:text-neutral-500 dark:focus:border-[#ff6573] dark:focus:ring-[#ff6573]/10"
                    id="contact"
                    name="contact"
                    placeholder="Your contact number"
                    required
                    type="tel"
                    value={foodPartner.contact}
                    onChange={(e) => setFoodPartner({...foodPartner, contact: e.target.value})}
                  />
                </div>
                <div>
                  <label
                    className="mb-2 block text-sm font-medium text-neutral-700 dark:text-neutral-300"
                    htmlFor="password"
                  >
                    Password
                  </label>
                  <input
                    autoComplete="new-password"
                    className="w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-950 outline-none transition placeholder:text-neutral-400 focus:border-[#e23744] focus:ring-4 focus:ring-[#e23744]/10 dark:border-neutral-700 dark:bg-neutral-950 dark:text-white dark:placeholder:text-neutral-500 dark:focus:border-[#ff6573] dark:focus:ring-[#ff6573]/10"
                    id="password"
                    name="password"
                    placeholder="Create a password"
                    required
                    type="password"
                    value={foodPartner.password}
                    onChange={(e) => setFoodPartner({...foodPartner, password: e.target.value})}
                  />
                </div>
              </div>
              <button
                aria-busy={isSubmitting}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#e23744] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#c92d3a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e23744] disabled:cursor-not-allowed disabled:opacity-70 dark:bg-[#e94b58] dark:hover:bg-[#f05b67]"
                disabled={isSubmitting}
                type="button"
                onClick={handleSubmit}
              >
                {isSubmitting && <span aria-hidden="true" className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />}
                {isSubmitting ? 'Creating account...' : 'Create partner account'}
              </button>

              <p className="mt-7 text-center text-sm text-neutral-500 dark:text-neutral-400">
                Already partnered with us?{' '}
                <Link
                  className="font-semibold text-[#d72f3c] hover:text-[#b92330] dark:text-[#ff7b86] dark:hover:text-[#ffa0a7]"
                  to="/food-partner/login"
                >
                  Log in
                </Link>
              </p>
            </div>
            <p className="mt-5 text-center text-xs leading-5 text-neutral-400 dark:text-neutral-500">
              By continuing, you agree to SavorLoop&apos;s Terms of Service and
              Privacy Policy.
            </p>
          </section>
        </div>
      </div>
    </main>
  )
}

export default FoodPartnerRegister
