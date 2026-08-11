import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { userApi } from "../api";
import { Alert } from "../components/Alert";
import { getErrorMessage, saveSession } from "../utils";

export default function Login() {
  const navigate = useNavigate(); const location = useLocation();
  const [form,setForm]=useState({userMail:"",userPassword:""}); const [error,setError]=useState(""); const [loading,setLoading]=useState(false);
  const submit=async e=>{e.preventDefault();setError("");if(!form.userMail||!form.userPassword)return setError("Enter email and password.");try{setLoading(true);const res=await userApi.login(form);const token=typeof res.data==="string"?res.data:res.data?.token;if(!token||token.includes("Invalid"))throw new Error("Invalid email or password.");saveSession(token);try{const p=await userApi.profile();localStorage.setItem("jobportal_user",JSON.stringify(p.data));}catch{}navigate(location.state?.from||"/jobs");}catch(err){setError(getErrorMessage(err));}finally{setLoading(false);}};
  return <div className="auth-page"><div className="auth-card"><div className="auth-heading"><div className="logo-large">J</div><h1>Welcome back</h1><p>Login to continue to JobPortal.</p></div><Alert error={error}/><form onSubmit={submit} className="stack"><label className="field"><span>Email</span><input type="email" value={form.userMail} onChange={e=>setForm({...form,userMail:e.target.value})} placeholder="you@example.com"/></label><label className="field"><span>Password</span><input type="password" value={form.userPassword} onChange={e=>setForm({...form,userPassword:e.target.value})} placeholder="••••••••"/></label><button className="button primary full" disabled={loading}>{loading?"Signing in...":"Login"}</button></form><p className="auth-foot">New here? <Link to="/register">Create an account</Link></p></div></div>;
}
