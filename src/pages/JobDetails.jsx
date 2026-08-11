import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { jobApi, applicationApi } from "../api";
import { Alert, Loading } from "../components/Alert";
import { getErrorMessage, isLoggedIn } from "../utils";

export default function JobDetails() {
    const { jobId } = useParams();

    const [job, setJob] = useState(null);

    const [form, setForm] = useState({
        userId: "",
        coverLetter: "",
        resumeUrl: ""
    });

    const [loading, setLoading] = useState(true);
    const [applying, setApplying] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    useEffect(() => {
        const loadJob = async () => {
            try {
                setLoading(true);
                setError("");

                // Get selected job from sessionStorage
                const stored = sessionStorage.getItem("selected_job");

                const selected = stored ? JSON.parse(stored) : null;

                /*
                 * Currently URL contains job title:
                 *
                 * /job/Java Backend Developer
                 *
                 * So first try to load the complete job object
                 * from sessionStorage.
                 */
                if (
                    selected &&
                    selected.jobTitle === jobId &&
                    selected.jobId
                ) {
                    setJob(selected);
                    return;
                }

                /*
                 * Fallback:
                 * Get jobs from backend and find the selected job.
                 */
                const response = await jobApi.getAll({
                    page: 0,
                    size: 100
                });

                const allJobs = response.data?.content || [];

                const found =
                    allJobs.find(
                        (item) =>
                            item.jobTitle === jobId &&
                            (!selected?.companyName ||
                                item.companyName === selected.companyName)
                    ) ||
                    allJobs.find(
                        (item) => item.jobTitle === jobId
                    );

                if (found) {
                    setJob(found);
                } else if (selected) {
                    setJob(selected);
                } else {
                    setError("This job could not be found.");
                }

            } catch (e) {
                setError(getErrorMessage(e));
            } finally {
                setLoading(false);
            }
        };

        loadJob();
    }, [jobId]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;

        setForm((current) => ({
            ...current,
            [name]: value
        }));
    };

    const apply = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        // User must be logged in
        if (!isLoggedIn()) {
            setError("Please login before applying.");
            return;
        }

        // User ID required
        if (!form.userId.trim()) {
            setError("Please enter your User ID.");
            return;
        }

        // Job ID required
        if (!job?.jobId) {
            setError("Job ID is missing.");
            return;
        }

        try {
            setApplying(true);

            const applicationData = {
                userId: form.userId.trim(),

                // IMPORTANT:
                // Use actual Job ID from the job object.
                // Do NOT use the URL parameter because
                // URL parameter currently contains job title.
                jobId: job.jobId,

                coverLetter: form.coverLetter.trim(),

                resumeUrl: form.resumeUrl.trim()
            };

            console.log(
                "Application request:",
                applicationData
            );

            const response =
                await applicationApi.apply(applicationData);

            setSuccess(
                response.data || "Applied successfully."
            );

            // Clear only application fields after success
            setForm((current) => ({
                ...current,
                coverLetter: "",
                resumeUrl: ""
            }));

        } catch (e) {
            console.error(
                "Application error:",
                e
            );

            setError(
                getErrorMessage(e)
            );

        } finally {
            setApplying(false);
        }
    };

    if (loading) {
        return <Loading />;
    }

    return (
        <div className="job-details-page">

            {/* Error message */}
            {error && (
                <Alert
                    type="error"
                    message={error}
                />
            )}

            {/* Success message */}
            {success && (
                <Alert
                    type="success"
                    message={success}
                />
            )}

            {!job ? (
                <div className="card">
                    <h2>Job not found</h2>

                    <p>
                        The requested job could not be found.
                    </p>
                </div>
            ) : (
                <>
                    {/* =================================
              JOB HEADER
          ================================= */}

                    <div className="job-header card">

                        <div className="job-header-icon">
                            {(job.companyName || "J")
                                .slice(0, 1)
                                .toUpperCase()}
                        </div>

                        <div className="job-header-content">

              <span className="eyebrow">
                JOB DETAILS
              </span>

                            <h1>
                                {job.jobTitle}
                            </h1>

                            <p>
                                {job.companyName || "Company"}
                                {" · "}
                                {job.location || "Location not specified"}
                            </p>

                        </div>

                        <span className="job-type">
              {job.employementType || "FULLTIME"}
            </span>

                    </div>


                    {/* =================================
              JOB CONTENT
          ================================= */}

                    <div className="job-details-grid">

                        {/* =================================
                LEFT SIDE
            ================================= */}

                        <div>

                            {/* Job description */}

                            <div className="card">

                                <h2>
                                    About the role
                                </h2>

                                <p className="job-description">
                                    {job.jobDes ||
                                        "No job description available."}
                                </p>

                                <h3>
                                    Required skills
                                </h3>

                                <div className="chips">

                                    {(job.skillReq || "")
                                        .split(/[,|]/)
                                        .map((skill) =>
                                            skill.trim()
                                        )
                                        .filter(Boolean)
                                        .map((skill, index) => (

                                            <span
                                                className="chip"
                                                key={`${skill}-${index}`}
                                            >
                        {skill}
                      </span>

                                        ))}

                                </div>

                            </div>


                            {/* Job information */}

                            <div className="card job-meta-grid">

                                <div className="job-meta-item">

                  <span>
                    Salary
                  </span>

                                    <strong>
                                        ₹ {job.salary ?? "—"}
                                    </strong>

                                </div>


                                <div className="job-meta-item">

                  <span>
                    Experience
                  </span>

                                    <strong>
                                        {job.experienceReq ?? "—"}

                                        {job.experienceReq
                                            ? " years"
                                            : ""}
                                    </strong>

                                </div>


                                <div className="job-meta-item">

                  <span>
                    Posted by
                  </span>

                                    <strong>
                                        {job.jobPostedBy || "—"}
                                    </strong>

                                </div>

                            </div>

                        </div>


                        {/* =================================
                RIGHT SIDE - APPLY
            ================================= */}

                        <div className="card apply-card">

                            <h2>
                                Apply for this job
                            </h2>

                            <p className="apply-description">
                                Enter your User ID and review
                                the Job ID before applying.
                            </p>


                            <form onSubmit={apply}>

                                {/* ============================
                    USER ID
                ============================ */}

                                <label className="field">

                  <span>
                    User ID
                  </span>

                                    <input
                                        type="text"
                                        name="userId"
                                        value={form.userId}
                                        onChange={handleInputChange}
                                        placeholder="USERxxxxxxxx"
                                    />

                                </label>


                                {/* ============================
                    JOB ID
                ============================ */}

                                <label className="field">

                  <span>
                    Job ID
                  </span>

                                    <input
                                        type="text"
                                        value={job.jobId || ""}
                                        readOnly
                                    />

                                </label>


                                {/* ============================
                    RESUME URL
                ============================ */}

                                <label className="field">

                  <span>
                    Resume URL
                  </span>

                                    <input
                                        type="url"
                                        name="resumeUrl"
                                        value={form.resumeUrl}
                                        onChange={handleInputChange}
                                        placeholder="https://..."
                                    />

                                </label>


                                {/* ============================
                    COVER LETTER
                ============================ */}

                                <label className="field">

                  <span>
                    Cover Letter
                  </span>

                                    <textarea
                                        name="coverLetter"
                                        rows="6"
                                        value={form.coverLetter}
                                        onChange={handleInputChange}
                                        placeholder="Tell the recruiter why you're a good fit."
                                    />

                                </label>


                                {/* ============================
                    APPLY BUTTON
                ============================ */}

                                <button
                                    type="submit"
                                    className="button primary full"
                                    disabled={applying}
                                >
                                    {applying
                                        ? "Applying..."
                                        : "Apply Now"}
                                </button>

                            </form>

                        </div>

                    </div>
                </>
            )}

        </div>
    );
}