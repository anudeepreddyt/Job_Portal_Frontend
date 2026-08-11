import { NavLink, useNavigate } from "react-router-dom";
import { currentUser, isLoggedIn, logout } from "../utils";

export default function Layout({ children }) {
  const navigate = useNavigate();
  const user = currentUser();
  const logged = isLoggedIn();

  const signOut = () => { logout(); navigate("/login"); };

  return <div className="app-shell">
    <header className="topbar">
      <div className="brand-wrap">
        <div className="logo-mark">J</div>
        <div><div className="brand">JobPortal</div><div className="brand-sub">Find work. Apply. Grow.</div></div>
      </div>
      <div className="top-actions">
        {logged ? <>
          <span className="welcome">{user?.userFullName || "Welcome"}</span>
          <button className="ghost-btn" onClick={signOut}>Logout</button>
        </> : <NavLink className="top-login" to="/login">Login</NavLink>}
      </div>
    </header>
    <nav className="nav-bar">
      <div className="nav-inner">
        <NavLink to="/jobs" className={({isActive})=>`nav-link ${isActive?"active":""}`}>Jobs</NavLink>
        {logged && <NavLink to="/applications" className={({isActive})=>`nav-link ${isActive?"active":""}`}>My Applications</NavLink>}
        {logged && <NavLink to="/profile" className={({isActive})=>`nav-link ${isActive?"active":""}`}>Profile</NavLink>}
        <NavLink to="/ai" className={({isActive})=>`nav-link ${isActive?"active":""}`}>AI Assistant</NavLink>
        {logged && user?.role === "ADMIN" && <NavLink to="/admin" className={({isActive})=>`nav-link ${isActive?"active":""}`}>Admin</NavLink>}
      </div>
    </nav>
    <main className="main-container">{children}</main>
  </div>;
}
