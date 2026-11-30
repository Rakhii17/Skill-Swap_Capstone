import { useEffect, useState } from "react";
import API from "./services/api";
import "./App.css";


function AnimatedNumber({ value }) {
    const [displayValue, setDisplayValue] = useState(0);

    useEffect(() => {
        const target = Number(value) || 0;
        let current = 0;

        if (target === 0) {
            setDisplayValue(0);
            return;
        }

        const step = Math.max(1, Math.ceil(target / 20));

        const timer = setInterval(() => {
            current += step;

            if (current >= target) {
                current = target;
                clearInterval(timer);
            }

            setDisplayValue(current);
        }, 35);

        return () => clearInterval(timer);
    }, [value]);

    return <>{displayValue}</>;
}

function Toast({ message, onClose }) {
    if (!message) return null;

    return (
        <div className="toast-message" role="status">
            <span className="toast-icon">✓</span>
            <span className="toast-text">{message}</span>
            <button type="button" aria-label="Close notification" onClick={onClose}>
                ×
            </button>
        </div>
    );
}

function App() {
    const [token, setToken] = useState(localStorage.getItem("token"));
    const [isRegister, setIsRegister] = useState(false);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [currentUser, setCurrentUser] = useState(null);
    const [skills, setSkills] = useState([]);
    const [mySkills, setMySkills] = useState([]);
    const [requests, setRequests] = useState([]);

    const [search, setSearch] = useState("");

    const [skillName, setSkillName] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("");
    const [type, setType] = useState("teach");
    const [level, setLevel] = useState("Beginner");

    const [selectedOffer, setSelectedOffer] = useState("");
    const [message, setMessage] = useState("");
    const [darkMode, setDarkMode] = useState(
        localStorage.getItem("skillswap-theme") === "dark"
    );
    const [toast, setToast] = useState("");

    // Apply and remember the selected colour theme.
    useEffect(() => {
        document.body.classList.toggle("dark-mode", darkMode);
        localStorage.setItem("skillswap-theme", darkMode ? "dark" : "light");
    }, [darkMode]);

    // Turn existing success/error messages into temporary toast notifications.
    useEffect(() => {
        if (!message) return;

        setToast(message);
        const timer = setTimeout(() => setToast(""), 3500);

        return () => clearTimeout(timer);
    }, [message]);

    const loadSkills = async () => {
        try {
            const response = await API.get("/skills");
            const allSkills = response.data.skills || [];

            setSkills(allSkills);

            if (currentUser) {
                setMySkills(
                    allSkills.filter(
                        (skill) => skill.user?._id === currentUser._id
                    )
                );
            }
        } catch (error) {
            setMessage("Unable to load skills");
        }
    };

    const loadRequests = async () => {
        try {
            const response = await API.get("/exchanges");
            setRequests(response.data.requests || []);
        } catch (error) {
            setMessage("Unable to load exchange requests");
        }
    };

    useEffect(() => {
        if (token) {
            const loadData = async () => {
                try {
                    const userResponse = await API.get("/users/profile");
                    const user = userResponse.data.user;

                    setCurrentUser(user);

                    const skillResponse = await API.get("/skills");
                    const allSkills = skillResponse.data.skills || [];

                    setSkills(allSkills);

                    setMySkills(
                        allSkills.filter(
                            (skill) => skill.user?._id === user._id
                        )
                    );

                    const requestResponse = await API.get("/exchanges");
                    setRequests(requestResponse.data.requests || []);

                } catch (error) {
                    localStorage.removeItem("token");
                    setToken(null);
                    setMessage("Please login again");
                }
            };

            loadData();
        }
    }, [token]);

    const handleAuth = async (e) => {
        e.preventDefault();

        try {
            if (isRegister) {
                await API.post("/users/register", {
                    name,
                    email,
                    password
                });

                setMessage("Registration successful! Please login.");
                setIsRegister(false);

            } else {
                const response = await API.post("/users/login", {
                    email,
                    password
                });

                localStorage.setItem("token", response.data.token);
                setToken(response.data.token);
                setMessage("Login successful!");
            }

        } catch (error) {
            setMessage(
                error.response?.data?.message || "Something went wrong"
            );
        }
    };

    const addSkill = async (e) => {
        e.preventDefault();

        try {
            await API.post("/skills", {
                skillName,
                description,
                category,
                type,
                level
            });

            setMessage("Skill added successfully!");

            setSkillName("");
            setDescription("");
            setCategory("");

            await loadSkills();

        } catch (error) {
            setMessage(
                error.response?.data?.message || "Unable to add skill"
            );
        }
    };

    const searchSkills = async () => {
        try {
            const response = await API.get("/skills/search", {
                params: { keyword: search }
            });

            setSkills(response.data.skills || []);

        } catch (error) {
            setMessage("Search failed");
        }
    };

    const sendExchangeRequest = async (skill) => {
        if (!selectedOffer) {
            setMessage("Please select your skill to offer");
            return;
        }

        try {
            await API.post("/exchanges", {
                receiver: skill.user._id,
                skillOffered: selectedOffer,
                skillRequested: skill._id,
                message: "I would like to exchange skills!"
            });

            setMessage("Exchange request sent successfully!");
            setSelectedOffer("");

            await loadRequests();

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Unable to send exchange request"
            );
        }
    };

    const updateRequest = async (id, status) => {
        try {
            await API.put(`/exchanges/${id}`, { status });

            setMessage(`Request ${status} successfully!`);

            await loadRequests();

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Unable to update request"
            );
        }
    };

    const logout = () => {
        localStorage.removeItem("token");

        setToken(null);
        setCurrentUser(null);
        setSkills([]);
        setMySkills([]);
        setRequests([]);
        setMessage("Logged out successfully");
    };

    const incomingRequests = requests.filter(
        (request) => request.receiver?._id === currentUser?._id
    );

    const sentRequests = requests.filter(
        (request) => request.sender?._id === currentUser?._id
    );

    if (!token) {
        return (
            <div className="auth-page">
                <Toast message={toast} onClose={() => setToast("")} />
                <div className="auth-decoration">
                    <div className="auth-brand">
                        <div className="brand-icon">S</div>
                        <span>SkillSwap</span>
                    </div>

                    <div className="auth-intro">
                        <span className="eyebrow">LEARN • SHARE • GROW</span>
                        <h1>Exchange skills.<br />Build connections.</h1>
                        <p>
                            Discover what others can teach you and share
                            what you know with a community of learners.
                        </p>
                        <div className="auth-points">
                            <span>✦ Learn something new</span>
                            <span>✦ Share your knowledge</span>
                            <span>✦ Connect with people</span>
                        </div>
                    </div>
                </div>

                <div className="auth-side">
                    <div className="auth-card">
                        <div className="mobile-brand">SkillSwap</div>

                        <span className="eyebrow">
                            {isRegister ? "JOIN THE COMMUNITY" : "WELCOME BACK"}
                        </span>

                        <h2>
                            {isRegister ? "Create your account" : "Sign in to SkillSwap"}
                        </h2>

                        <p className="auth-subtitle">
                            {isRegister
                                ? "Start sharing and learning new skills."
                                : "Continue your learning journey."}
                        </p>

                        <form onSubmit={handleAuth}>
                            {isRegister && (
                                <div className="form-group">
                                    <label>Your name</label>
                                    <input
                                        type="text"
                                        placeholder="Enter your name"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        required
                                    />
                                </div>
                            )}

                            <div className="form-group">
                                <label>Email address</label>
                                <input
                                    type="email"
                                    placeholder="you@example.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Password</label>
                                <input
                                    type="password"
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>

                            <button className="primary-btn auth-submit" type="submit">
                                {isRegister ? "Create Account →" : "Sign In →"}
                            </button>
                        </form>

                        {message && <p className="message-text">{message}</p>}

                        <div className="auth-switch">
                            {isRegister
                                ? "Already have an account?"
                                : "New to SkillSwap?"}

                            <button
                                className="text-btn"
                                onClick={() => {
                                    setIsRegister(!isRegister);
                                    setMessage("");
                                }}
                            >
                                {isRegister ? "Sign in" : "Create account"}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="app-layout">
            <div className="floating-shapes" aria-hidden="true">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
            </div>
            <aside className="sidebar">
                <a href="#dashboard" className="brand">
                    <div className="brand-icon">S</div>
                    <span>SkillSwap</span>
                </a>

                <div className="sidebar-label">MENU</div>

                <nav className="side-nav">
                    <a href="#dashboard" className="nav-link active">
                        <span>⌂</span> Dashboard
                    </a>
                    <a href="#add-skill" className="nav-link">
                        <span>＋</span> Add a Skill
                    </a>
                    <a href="#explore" className="nav-link">
                        <span>◈</span> Explore Skills
                    </a>
                    <a href="#requests" className="nav-link">
                        <span>⇄</span> My Requests
                    </a>
                </nav>

                <div className="sidebar-bottom">
                    <div className="sidebar-help">
                        <div className="help-icon">✦</div>
                        <strong>Keep learning!</strong>
                        <p>Every skill shared creates a new opportunity.</p>
                    </div>

                    <button className="logout-btn" onClick={logout}>
                        ↪ &nbsp; Logout
                    </button>
                </div>
            </aside>

            <main className="main-content" id="dashboard">
                <header className="topbar">
                    <div>
                        <span className="topbar-label">YOUR LEARNING SPACE</span>
                        <h2>Dashboard</h2>
                    </div>

                    <div className="topbar-actions">
                        <button
                            type="button"
                            className="theme-toggle"
                            onClick={() => setDarkMode((previous) => !previous)}
                            aria-label="Toggle colour theme"
                        >
                            {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
                        </button>
                    </div>

                    <div className="user-profile">
                        <div className="avatar">
                            {currentUser?.name?.charAt(0).toUpperCase() || "U"}
                        </div>
                        <div>
                            <strong>{currentUser?.name || "User"}</strong>
                            <span>Member</span>
                        </div>
                    </div>
                </header>

                <section className="welcome-banner">
                    <div>
                        <span className="banner-tag">YOUR SKILL JOURNEY STARTS HERE</span>
                        <h1>Hello, {currentUser?.name || "there"}! 👋</h1>
                        <p>
                            Share what you know, discover what you don't,
                            and grow together.
                        </p>
                        <a href="#explore" className="banner-btn">
                            Explore Skills <span>→</span>
                        </a>
                    </div>
                    <div className="banner-art">✦</div>
                </section>

                <section className="stats-grid">
                    <div className="stat-card">
                        <div className="stat-icon purple">◈</div>
                        <div>
                            <span>Total Skills</span>
                            <h2><AnimatedNumber value={skills.length} /></h2>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon pink">✧</div>
                        <div>
                            <span>My Skills</span>
                            <h2><AnimatedNumber value={mySkills.length} /></h2>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon blue">⇄</div>
                        <div>
                            <span>Incoming Requests</span>
                            <h2><AnimatedNumber value={incomingRequests.length} /></h2>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon green">✓</div>
                        <div>
                            <span>Sent Requests</span>
                            <h2><AnimatedNumber value={sentRequests.length} /></h2>
                        </div>
                    </div>
                </section>

                <Toast
                    message={toast}
                    onClose={() => {
                        setToast("");
                        setMessage("");
                    }}
                />

                <section className="content-section" id="add-skill">
                    <div className="section-heading">
                        <div>
                            <span className="eyebrow">CONTRIBUTE</span>
                            <h2>Share your knowledge</h2>
                            <p>Add a skill that you can teach or want to learn.</p>
                        </div>
                        <div className="heading-icon">✎</div>
                    </div>

                    <div className="panel">
                        <form className="skill-form-grid" onSubmit={addSkill}>
                            <div className="form-group">
                                <label>Skill name *</label>
                                <input
                                    placeholder="e.g. Java, Photography"
                                    value={skillName}
                                    onChange={(e) => setSkillName(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Category *</label>
                                <input
                                    placeholder="e.g. Programming"
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="form-group full-width">
                                <label>Description</label>
                                <input
                                    placeholder="Tell others a little about this skill"
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                />
                            </div>

                            <div className="form-group">
                                <label>Skill type</label>
                                <select
                                    value={type}
                                    onChange={(e) => setType(e.target.value)}
                                >
                                    <option value="teach">I Can Teach</option>
                                    <option value="learn">I Want to Learn</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label>Experience level</label>
                                <select
                                    value={level}
                                    onChange={(e) => setLevel(e.target.value)}
                                >
                                    <option>Beginner</option>
                                    <option>Intermediate</option>
                                    <option>Advanced</option>
                                </select>
                            </div>

                            <div className="full-width">
                                <button className="primary-btn" type="submit">
                                    + Add Skill
                                </button>
                            </div>
                        </form>
                    </div>
                </section>

                <section className="content-section" id="explore">
                    <div className="section-heading">
                        <div>
                            <span className="eyebrow">DISCOVER</span>
                            <h2>Explore skills</h2>
                            <p>Find people who can teach you something new.</p>
                        </div>
                    </div>

                    <div className="search-panel">
                        <input
                            placeholder="Search by skill, category or keyword..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") searchSkills();
                            }}
                        />
                        <button className="primary-btn" onClick={searchSkills}>
                            Search
                        </button>
                        <button
                            className="secondary-btn"
                            onClick={() => {
                                setSearch("");
                                loadSkills();
                            }}
                        >
                            Show All
                        </button>
                    </div>

                    <div className="skills-grid">
                        {skills.map((skill) => (
                            <div className="skill-card" key={skill._id}>
                                <div className="skill-card-top">
                                    <div className="skill-symbol">✦</div>
                                    <span className={`type-badge ${skill.type}`}>
                                        {skill.type === "teach" ? "Can Teach" : "Wants to Learn"}
                                    </span>
                                </div>

                                <h3>{skill.skillName}</h3>
                                <p className="skill-description">
                                    {skill.description || "No description provided."}
                                </p>

                                <div className="skill-tags">
                                    <span>{skill.category}</span>
                                    <span>{skill.level}</span>
                                </div>

                                <div className="skill-owner">
                                    <div className="small-avatar">
                                        {skill.user?.name?.charAt(0).toUpperCase() || "U"}
                                    </div>
                                    <span>By <strong>{skill.user?.name || "User"}</strong></span>
                                </div>

                                {currentUser &&
                                    skill.user?._id !== currentUser._id && (
                                        <div className="exchange-action">
                                            <select
                                                value={selectedOffer}
                                                onChange={(e) =>
                                                    setSelectedOffer(e.target.value)
                                                }
                                            >
                                                <option value="">
                                                    Choose your skill to offer
                                                </option>

                                                {mySkills
                                                    .filter((item) => item.type === "teach")
                                                    .map((item) => (
                                                        <option
                                                            key={item._id}
                                                            value={item._id}
                                                        >
                                                            {item.skillName}
                                                        </option>
                                                    ))}
                                            </select>

                                            <button
                                                className="primary-btn full-btn"
                                                onClick={() => sendExchangeRequest(skill)}
                                            >
                                                Send Exchange Request →
                                            </button>
                                        </div>
                                    )}
                            </div>
                        ))}
                    </div>

                    {skills.length === 0 && (
                        <div className="empty-state">
                            <div>◇</div>
                            <h3>No skills found</h3>
                            <p>Try another search or add a new skill.</p>
                        </div>
                    )}
                </section>

                <section className="content-section" id="requests">
                    <div className="section-heading">
                        <div>
                            <span className="eyebrow">CONNECTIONS</span>
                            <h2>My exchange requests</h2>
                            <p>Keep track of your skill exchange activity.</p>
                        </div>

                        <button className="secondary-btn" onClick={loadRequests}>
                            ↻ Refresh
                        </button>
                    </div>

                    <div className="request-group">
                        <h3 className="request-heading">
                            <span className="request-dot incoming-dot"></span>
                            Incoming requests
                            <span className="count-pill">{incomingRequests.length}</span>
                        </h3>

                        {incomingRequests.length === 0 && (
                            <div className="empty-state compact">
                                <p>No incoming requests yet.</p>
                            </div>
                        )}

                        {incomingRequests.map((request) => (
                            <div className="request-card" key={request._id}>
                                <div className="request-info">
                                    <div className="request-avatar">
                                        {request.sender?.name?.charAt(0).toUpperCase() || "U"}
                                    </div>
                                    <div>
                                        <h4>{request.sender?.name || "User"}</h4>
                                        <p>Wants to exchange skills with you</p>
                                    </div>
                                </div>

                                <div className="request-skills">
                                    <span>Offering: <strong>{request.skillOffered?.skillName}</strong></span>
                                    <span>Requesting: <strong>{request.skillRequested?.skillName}</strong></span>
                                </div>

                                <div className="request-footer">
                                    <span className={`status-badge ${request.status}`}>
                                        {request.status}
                                    </span>

                                    {request.status === "pending" && (
                                        <div className="request-buttons">
                                            <button
                                                className="accept-btn"
                                                onClick={() => updateRequest(request._id, "accepted")}
                                            >
                                                ✓ Accept
                                            </button>
                                            <button
                                                className="reject-btn"
                                                onClick={() => updateRequest(request._id, "rejected")}
                                            >
                                                ✕ Reject
                                            </button>
                                        </div>
                                    )}

                                    {request.status === "accepted" && (
                                        <button
                                            className="accept-btn"
                                            onClick={() => updateRequest(request._id, "completed")}
                                        >
                                            ✓ Mark as Completed
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="request-group">
                        <h3 className="request-heading">
                            <span className="request-dot sent-dot"></span>
                            Sent requests
                            <span className="count-pill">{sentRequests.length}</span>
                        </h3>

                        {sentRequests.length === 0 && (
                            <div className="empty-state compact">
                                <p>You haven't sent any requests yet.</p>
                            </div>
                        )}

                        {sentRequests.map((request) => (
                            <div className="request-card" key={request._id}>
                                <div className="request-info">
                                    <div className="request-avatar sent-avatar">
                                        {request.receiver?.name?.charAt(0).toUpperCase() || "U"}
                                    </div>
                                    <div>
                                        <h4>{request.receiver?.name || "User"}</h4>
                                        <p>Your skill exchange request</p>
                                    </div>
                                </div>

                                <div className="request-skills">
                                    <span>Offering: <strong>{request.skillOffered?.skillName}</strong></span>
                                    <span>Requesting: <strong>{request.skillRequested?.skillName}</strong></span>
                                </div>

                                <div className="request-footer">
                                    <span className={`status-badge ${request.status}`}>
                                        {request.status}
                                    </span>

                                    {request.status === "accepted" && (
                                        <button
                                            className="accept-btn"
                                            onClick={() => updateRequest(request._id, "completed")}
                                        >
                                            ✓ Mark as Completed
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <footer className="app-footer">
                    Made for learners, built on sharing. <span>✦ SkillSwap</span>
                </footer>
            </main>
        </div>
    );
}

export default App;