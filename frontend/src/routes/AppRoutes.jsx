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
import AdminDashboard from "../pages/admin/Dashboard";
import AdminOrders from "../pages/admin/Orders";
import AdminCustomers from "../pages/admin/Customers";
import AdminPickupMap from "../pages/admin/PickupMap";
import AdminPayments from "../pages/admin/Payments";
import AdminPackages from "../pages/admin/Packages";
import AdminReports from "../pages/admin/Reports";
import AdminFeedback from "../pages/admin/Feedback";
import AdminSettings from "../pages/admin/Settings";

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
      <Route path="/admin/customers" element={<AdminCustomers />} />
      <Route path="/admin/pickup-map" element={<AdminPickupMap />} />
      <Route path="/admin/payments" element={<AdminPayments />} />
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
      <Route path="/admin/dashboard" element={<AdminDashboard />} />
      <Route path="/admin/orders" element={<AdminOrders />} />
      <Route path="/admin/packages" element={<AdminPackages />} />
      <Route path="/admin/reports" element={<AdminReports />} />
      <Route path="/admin/feedback" element={<AdminFeedback />} />
      <Route path="/admin/settings" element={<AdminSettings />} />


    </Routes>
  );
}

export default AppRoutes;