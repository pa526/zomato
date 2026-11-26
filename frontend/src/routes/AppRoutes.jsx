import { BrowserRouter as Router, Navigate, Route, Routes } from 'react-router-dom'
import FoodPartnerLogin from '../pages/FoodPartnerLogin'
import FoodPartnerRegister from '../pages/FoodPartnerRegister'
import UserLogin from '../pages/UserLogin'
import UserRegister from '../pages/UserRegister'
import { ToastContainer } from 'react-toastify';
import Home from '../pages/Home'
import CreateFoodpartner from '../pages/CreateFoodpartner'

const AppRoutes = () => {
  return (
    <>
    <ToastContainer/>
    <Router>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/user/register" element={<UserRegister />} />
        <Route path="/user/login" element={<UserLogin />} />
        <Route
          path="/food-partner/register"
          element={<FoodPartnerRegister />}
        />
        <Route path="/food-partner/login" element={<FoodPartnerLogin />} />
        <Route path="*" element={<Navigate to="/user/login" replace />} />
        <Route path='/create-food' element={<CreateFoodpartner/>}/>
      </Routes>
    </Router>
    </>
  )
}

export default AppRoutes