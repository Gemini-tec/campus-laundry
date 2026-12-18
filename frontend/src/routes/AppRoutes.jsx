import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Services from "../pages/Services";
import Prices from "../pages/Prices";
import HowItWorks from "../pages/HowItWorks";
import Contact from "../pages/Contact";
import Login from "../pages/Login";
import Register from "../pages/Register";
import TrackOrder from "../pages/TrackOrder";
import Dashboard from "../pages/customer/Dashboard";
import NewOrder from "../pages/customer/NewOrder";
import MyOrders from "../pages/customer/MyOrders";
import CustomerTrackOrder from "../pages/customer/TrackOrder";
import Payments from "../pages/customer/Payments";
import Notifications from "../pages/customer/Notifications";
import Feedback from "../pages/customer/Feedback";
import Profile from "../pages/customer/Profile";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/services" element={<Services />} />
      <Route path="/prices" element={<Prices />} />
      <Route path="/how-it-works" element={<HowItWorks />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/track-order" element={<TrackOrder />} />
      <Route path="/customer/dashboard" element={<Dashboard />} />
      <Route path="/customer/new-order" element={<NewOrder />} />
      <Route path="/customer/orders" element={<MyOrders />} />
      <Route
        path="/customer/track-order"
        element={<CustomerTrackOrder />}
      />
      <Route path="/customer/payments" element={<Payments />} />
      <Route
        path="/customer/notifications"
        element={<Notifications />}
      />
      <Route
        path="/customer/feedback"
        element={<Feedback />}
      />
      <Route
        path="/customer/profile"
        element={<Profile />}
      />

    </Routes>
  );
}

export default AppRoutes;