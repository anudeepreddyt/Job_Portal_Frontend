import { useNavigate } from "react-router-dom";

export default function JobCard({ job }) {
  const navigate = useNavigate();
  const openDetails = () => {
    sessionStorage.setItem("selected_job", JSON.stringify(job));
    navigate(`/jobs/${encodeURIComponent(job.jobTitle || "job")}`);
  };
  return <article className="job-card">
    <div className="job-card-top">
      <div className="company-logo">{(job.companyName || "J").slice(0,1).toUpperCase()}</div>
      <div className="job-title-wrap">
        <h3>{job.jobTitle}</h3>
        <p>{job.companyName || "Company"}</p>
      </div>
      <span className={`status-pill ${job.active === false ? "inactive" : "active"}`}>{job.active === false ? "Closed" : "Active"}</span>
    </div>
    <div className="job-meta">
      <span>📍 {job.location || "—"}</span>
      <span>₹ {job.salary ?? "—"}</span>
      <span>{job.employementType || "—"}</span>
      <span>{job.experienceReq ?? 0} yrs exp</span>
    </div>
    <p className="job-desc">{job.jobDes || "No description available."}</p>
    <div className="job-tags">{(job.skillReq || "").split(/[,|]/).map(s=>s.trim()).filter(Boolean).slice(0,5).map(s=><span key={s}>{s}</span>)}</div>
    <div className="job-card-footer"><small>Posted by {job.jobPostedBy || "—"}</small><button className="button small" onClick={openDetails}>View Details</button></div>
  </article>;
}
