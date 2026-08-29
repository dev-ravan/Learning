import { NavLink,Outlet } from "react-router-dom";
import { useState } from "react";
const DashboardLayout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(true);
  return (
    <div>
      <h1>TRUS Dashboard</h1>

      <nav>
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/dashboard/patients">Patients</NavLink>
        <NavLink to="/dashboard/doctors">Doctors</NavLink>
        <NavLink to="/dashboard/reports">Reports</NavLink>
      </nav>

      <hr />

      <Outlet context={{setSidebarOpen,sidebarOpen}}/>
    </div>  )
}

export default DashboardLayout