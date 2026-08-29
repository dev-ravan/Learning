import useAuth from "../hooks/useAuth"
import { Navigate, Outlet } from "react-router-dom";

const GuestRoute = () => {
  const {user} = useAuth();
  
  if (user) {
    return (<Navigate to="/dashboard"  replace/>)
  }

  return <Outlet />
}

export default GuestRoute