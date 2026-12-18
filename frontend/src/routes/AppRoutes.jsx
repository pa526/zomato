import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import FoodPartnerLogin from '../pages/FoodPartnerLogin'
import FoodPartnerRegister from '../pages/FoodPartnerRegister'
import UserLogin from '../pages/UserLogin'
import UserRegister from '../pages/UserRegister'
import { ToastContainer } from 'react-toastify';
import Home from '../pages/Home'
import CreateFood from '../pages/CreateFood'
import Profile from '../pages/Profile'
import AuthRoute from '../components/AuthRoute'

const AppRoutes = () => {
  return (
    <>
    <ToastContainer/>
    <Router>
      <Routes>
        <Route element={<AuthRoute requiresAuth />}>
          <Route path="/" element={<Home/>} />
          <Route path="/saved" element={<Home/>} />
        </Route>
        <Route path="/user/register" element={<UserRegister />} />
        <Route path="/user/login" element={<UserLogin />} />
        <Route
          path="/food-partner/register"
          element={<FoodPartnerRegister />}
        />
        <Route path="/food-partner/login" element={<FoodPartnerLogin />} />
      
        <Route element={<AuthRoute requiresAuth authType="food-partner" loginPath="/food-partner/login" />}>
          <Route path="/create-food" element={<CreateFood />} />
        </Route>
        <Route path='/food-partner/:id' element={<Profile/>}/>
      </Routes>
    </Router>
    </>
  )
}

export default AppRoutes
