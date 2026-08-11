import { useEffect, useState } from "react";
import { userApi } from "../api";
import { Alert } from "../components/Alert";
import { getErrorMessage } from "../utils";

export default function Profile() {
    const [profile, setProfile] = useState(null);

    const [form, setForm] = useState({
        userFullName: "",
        userMail: "",
        userPhoneNum: "",
        userLocation: "",
        userSkills: "",
        userExperience: 0,
    });

    const [password, setPassword] = useState({
        oldPassword: "",
        newPassoword: "",
    });

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    useEffect(() => {
        userApi
            .profile()
            .then((r) => {
                setProfile(r.data);
                setForm({
                    userFullName: r.data.userFullName || "",
                    userMail: r.data.userMail || "",
                    userPhoneNum: r.data.userPhoneNum || "",
                    userLocation: r.data.userLocation || "",
                    userSkills: r.data.userSkills || "",
                    userExperience: r.data.userExperience ?? 0,
                });
            })
            .catch((e) => setError(getErrorMessage(e)));
    }, []);

    const update = async (e, full = false) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        try {
            const updateData = {
                ...form,
                userExperience: Number(form.userExperience),
            };

            const r = full
                ? await userApi.changeProfile(updateData)
                : await userApi.updateProfile(updateData);

            setSuccess(r.data || "Profile updated successfully.");

            // Refresh profile after update
            const profileResponse = await userApi.profile();
            setProfile(profileResponse.data);

            setForm({
                userFullName: profileResponse.data.userFullName || "",
                userMail: profileResponse.data.userMail || "",
                userPhoneNum: profileResponse.data.userPhoneNum || "",
                userLocation: profileResponse.data.userLocation || "",
                userSkills: profileResponse.data.userSkills || "",
                userExperience: profileResponse.data.userExperience ?? 0,
            });

            // Update local storage also
            localStorage.setItem(
                "jobportal_user",
                JSON.stringify(profileResponse.data)
            );
        } catch (e) {
            setError(getErrorMessage(e));
        }
    };

    const changePassword = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        try {
            const r = await userApi.changePassword(password);

            setSuccess(r.data || "Password changed successfully.");

            setPassword({
                oldPassword: "",
                newPassoword: "",
            });
        } catch (e) {
            setError(getErrorMessage(e));
        }
    };

    return (
        <section>
            <div className="page-heading">
                <div>
                    <span className="eyebrow">PROFILE</span>
                    <h1>Your profile</h1>
                    <p>Manage your personal information and account settings.</p>
                </div>
            </div>

            <Alert error={error} success={success} />

            {profile && (
                <div className="two-column">

                    {/* ================= PROFILE INFORMATION ================= */}
                    <div className="card">
                        <h2>Profile information</h2>

                        <form onSubmit={(e) => update(e, false)} className="stack">

                            {/* USER ID - DISPLAY ONLY */}
                            <label className="field">
                                <span>User ID</span>

                                <input
                                    value={profile.userId || ""}
                                    readOnly
                                    disabled
                                    title="User ID cannot be changed"
                                />
                            </label>

                            <label className="field">
                                <span>Full name</span>

                                <input
                                    value={form.userFullName || ""}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            userFullName: e.target.value,
                                        })
                                    }
                                />
                            </label>

                            <label className="field">
                                <span>Email</span>

                                <input
                                    type="email"
                                    value={form.userMail || ""}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            userMail: e.target.value,
                                        })
                                    }
                                />
                            </label>

                            <label className="field">
                                <span>Phone</span>

                                <input
                                    value={form.userPhoneNum || ""}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            userPhoneNum: e.target.value,
                                        })
                                    }
                                />
                            </label>

                            <label className="field">
                                <span>Location</span>

                                <input
                                    value={form.userLocation || ""}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            userLocation: e.target.value,
                                        })
                                    }
                                />
                            </label>

                            <label className="field">
                                <span>Skills</span>

                                <input
                                    value={form.userSkills || ""}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            userSkills: e.target.value,
                                        })
                                    }
                                />
                            </label>

                            <label className="field">
                                <span>Experience</span>

                                <input
                                    type="number"
                                    min="0"
                                    value={form.userExperience ?? 0}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            userExperience: e.target.value,
                                        })
                                    }
                                />
                            </label>

                            <button className="button primary">
                                Save Changes
                            </button>
                        </form>
                    </div>

                    {/* ================= CHANGE PASSWORD ================= */}
                    <div className="card">
                        <h2>Change password</h2>

                        <form onSubmit={changePassword} className="stack">

                            <label className="field">
                                <span>Old password</span>

                                <input
                                    type="password"
                                    value={password.oldPassword}
                                    onChange={(e) =>
                                        setPassword({
                                            ...password,
                                            oldPassword: e.target.value,
                                        })
                                    }
                                />
                            </label>

                            <label className="field">
                                <span>New password</span>

                                <input
                                    type="password"
                                    value={password.newPassoword}
                                    onChange={(e) =>
                                        setPassword({
                                            ...password,
                                            newPassoword: e.target.value,
                                        })
                                    }
                                />
                            </label>

                            <button className="button secondary">
                                Change Password
                            </button>
                        </form>

                        <div className="profile-summary">
                            <span>Role</span>
                            <strong>{profile.role}</strong>
                        </div>

                        {/* USER ID SUMMARY */}
                        <div className="profile-summary">
                            <span>User ID</span>
                            <strong>{profile.userId}</strong>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}