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
    const [sessions, setSessions] = useState([]);
    const [scheduleExchange, setScheduleExchange] = useState("");
    const [sessionDate, setSessionDate] = useState("");
    const [sessionTime, setSessionTime] = useState("");
    const [sessionDuration, setSessionDuration] = useState(60);
    const [meetingLink, setMeetingLink] = useState("");

    // Learning Roadmap states
    const [roadmaps, setRoadmaps] = useState([]);
    const [roadmapTitle, setRoadmapTitle] = useState("");
    const [roadmapDescription, setRoadmapDescription] = useState("");
    const [roadmapDuration, setRoadmapDuration] = useState(30);
    const [milestoneText, setMilestoneText] = useState("");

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

    const loadSessions = async () => {
        try {
            const response = await API.get("/sessions");
            setSessions(response.data.sessions || []);
        } catch (error) {
            setMessage(error.response?.data?.message || "Unable to load sessions");
        }
    };

    const loadRoadmaps = async () => {
        try {
            const response = await API.get("/roadmaps");
            setRoadmaps(response.data.roadmaps || []);
        } catch (error) {
            setMessage("Unable to load learning roadmaps");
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

                    const roadmapResponse = await API.get("/roadmaps");
                    setRoadmaps(roadmapResponse.data.roadmaps || []);

                    const sessionResponse = await API.get("/sessions");
                    setSessions(sessionResponse.data.sessions || []);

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

    // Create a new learning roadmap
    const createRoadmap = async (e) => {
        e.preventDefault();

        const milestones = milestoneText
            .split("\n")
            .map((item) => item.trim())
            .filter((item) => item !== "")
            .map((item) => ({ title: item }));

        if (milestones.length === 0) {
            setMessage("Please add at least one milestone");
            return;
        }

        try {
            await API.post("/roadmaps", {
                title: roadmapTitle,
                description: roadmapDescription,
                duration: Number(roadmapDuration),
                milestones
            });

            setMessage("Learning roadmap created successfully!");
            setRoadmapTitle("");
            setRoadmapDescription("");
            setRoadmapDuration(30);
            setMilestoneText("");
            await loadRoadmaps();
        } catch (error) {
            setMessage(
                error.response?.data?.message || "Unable to create roadmap"
            );
        }
    };

    // Mark a milestone as completed or incomplete
    const toggleMilestone = async (roadmapId, milestoneId, completed) => {
        try {
            await API.patch(
                `/roadmaps/${roadmapId}/milestones/${milestoneId}`,
                { completed: !completed }
            );
            await loadRoadmaps();
        } catch (error) {
            setMessage(
                error.response?.data?.message || "Unable to update milestone"
            );
        }
    };

    // Delete a roadmap
    const deleteRoadmap = async (id) => {
        if (!window.confirm("Are you sure you want to delete this roadmap?")) {
            return;
        }

        try {
            await API.delete(`/roadmaps/${id}`);
            setMessage("Roadmap deleted successfully!");
            await loadRoadmaps();
        } catch (error) {
            setMessage(
                error.response?.data?.message || "Unable to delete roadmap"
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

    const createSession = async (e) => {
        e.preventDefault();

        if (!scheduleExchange || !sessionDate || !sessionTime) {
            setMessage("Please select an accepted request, date, and time");
            return;
        }

        try {
            const date = new Date(`${sessionDate}T${sessionTime}`).toISOString();

            await API.post("/sessions", {
                exchange: scheduleExchange,
                date,
                duration: Number(sessionDuration),
                meetingLink
            });

            setMessage("Learning session scheduled successfully!");
            setScheduleExchange("");
            setSessionDate("");
            setSessionTime("");
            setSessionDuration(60);
            setMeetingLink("");
            await loadSessions();
        } catch (error) {
            setMessage(error.response?.data?.message || "Unable to schedule session");
        }
    };

    const updateSessionStatus = async (sessionId, status) => {
        try {
            await API.patch(`/sessions/${sessionId}`, { status });
            setMessage(`Session marked as ${status}!`);
            await loadSessions();
        } catch (error) {
            setMessage(error.response?.data?.message || "Unable to update session");
        }
    };

    const openScheduleForm = (exchangeId) => {
        setScheduleExchange(exchangeId);
        document.getElementById("sessions")?.scrollIntoView({ behavior: "smooth" });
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
        setSessions([]);
        setRoadmaps([]);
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
                    <a href="#sessions" className="nav-link">
                        <span>◷</span> My Sessions
                    </a>
                    <a href="#roadmaps" className="nav-link">
                        <span>✧</span> Learning Roadmap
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

                <section className="content-section" id="roadmaps">
                    <div className="section-heading">
                        <div>
                            <span className="eyebrow">PLAN • PRACTICE • PROGRESS</span>
                            <h2>My learning roadmaps</h2>
                            <p>Set a learning goal, break it into milestones and track your progress.</p>
                        </div>
                        <div className="heading-icon">✧</div>
                    </div>

                    <div className="panel">
                        <form className="skill-form-grid" onSubmit={createRoadmap}>
                            <div className="form-group full-width">
                                <label>Learning goal *</label>
                                <input
                                    placeholder="e.g. Learn Java in 30 Days"
                                    value={roadmapTitle}
                                    onChange={(e) => setRoadmapTitle(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Duration (days) *</label>
                                <input
                                    type="number"
                                    min="1"
                                    value={roadmapDuration}
                                    onChange={(e) => setRoadmapDuration(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Description</label>
                                <input
                                    placeholder="What do you want to achieve?"
                                    value={roadmapDescription}
                                    onChange={(e) => setRoadmapDescription(e.target.value)}
                                />
                            </div>

                            <div className="form-group full-width">
                                <label>Milestones * (write one milestone per line)</label>
                                <textarea
                                    rows="5"
                                    placeholder={"Learn Java basics\nPractice loops and conditions\nLearn arrays and strings\nUnderstand OOP\nBuild a mini project"}
                                    value={milestoneText}
                                    onChange={(e) => setMilestoneText(e.target.value)}
                                    required
                                    style={{ width: "100%", resize: "vertical" }}
                                />
                            </div>

                            <div className="full-width">
                                <button className="primary-btn" type="submit">
                                    + Create Learning Roadmap
                                </button>
                            </div>
                        </form>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "18px", marginTop: "22px" }}>
                        {roadmaps.map((roadmap) => {
                            const completedCount = roadmap.milestones.filter((item) => item.completed).length;
                            const totalCount = roadmap.milestones.length;
                            const progress = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

                            return (
                                <div className="panel" key={roadmap._id} style={{ padding: "22px" }}>
                                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px" }}>
                                        <div>
                                            <h3 style={{ margin: "0 0 7px" }}>{roadmap.title}</h3>
                                            <p style={{ margin: 0, opacity: 0.75, fontSize: "13px" }}>
                                                {roadmap.duration} days · {roadmap.description || "Your learning journey"}
                                            </p>
                                        </div>
                                        <button
                                            type="button"
                                            className="reject-btn"
                                            onClick={() => deleteRoadmap(roadmap._id)}
                                            aria-label={`Delete ${roadmap.title}`}
                                        >
                                            Delete
                                        </button>
                                    </div>

                                    <div style={{ display: "flex", justifyContent: "space-between", margin: "20px 0 8px", fontSize: "13px" }}>
                                        <strong>Progress</strong>
                                        <strong>{progress}%</strong>
                                    </div>
                                    <div style={{ height: "9px", background: "var(--border, #e8e5ef)", borderRadius: "20px", overflow: "hidden" }}>
                                        <div style={{ width: `${progress}%`, height: "100%", background: "linear-gradient(90deg, #8b5cf6, #c084fc)", borderRadius: "20px", transition: "width 0.3s ease" }}></div>
                                    </div>
                                    <p style={{ fontSize: "12px", margin: "8px 0 16px", opacity: 0.7 }}>
                                        {completedCount} of {totalCount} milestones completed
                                    </p>

                                    <div style={{ display: "grid", gap: "10px" }}>
                                        {roadmap.milestones.map((milestone) => (
                                            <label key={milestone._id} style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "14px", cursor: "pointer", textDecoration: milestone.completed ? "line-through" : "none", opacity: milestone.completed ? 0.65 : 1 }}>
                                                <input
                                                    type="checkbox"
                                                    checked={milestone.completed}
                                                    onChange={() => toggleMilestone(roadmap._id, milestone._id, milestone.completed)}
                                                />
                                                {milestone.title}
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {roadmaps.length === 0 && (
                        <div className="empty-state" style={{ marginTop: "20px" }}>
                            <div>✧</div>
                            <h3>No learning roadmaps yet</h3>
                            <p>Create your first goal above and start tracking your progress.</p>
                        </div>
                    )}
                </section>

                <section className="content-section" id="sessions">
                    <div className="section-heading">
                        <div>
                            <span className="eyebrow">LEARN TOGETHER</span>
                            <h2>My learning sessions</h2>
                            <p>Schedule sessions with people whose exchange requests you have accepted.</p>
                        </div>
                        <button className="secondary-btn" type="button" onClick={loadSessions}>↻ Refresh</button>
                    </div>

                    <div className="panel session-form-panel">
                        <h3>Schedule a new session</h3>
                        <form className="skill-form-grid session-form-grid" onSubmit={createSession}>
                            <div className="form-group full-width">
                                <label>Accepted exchange request *</label>
                                <select value={scheduleExchange} onChange={(e) => setScheduleExchange(e.target.value)} required>
                                    <option value="">Select an accepted exchange</option>
                                    {requests.filter((request) => request.status === "accepted").map((request) => (
                                        <option key={request._id} value={request._id}>
                                            {(request.sender?._id === currentUser?._id ? request.receiver?.name : request.sender?.name) || "SkillSwap member"} — {request.skillOffered?.skillName || "Skill"} / {request.skillRequested?.skillName || "Skill"}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Date *</label>
                                <input type="date" value={sessionDate} onChange={(e) => setSessionDate(e.target.value)} required />
                            </div>
                            <div className="form-group">
                                <label>Time *</label>
                                <input type="time" value={sessionTime} onChange={(e) => setSessionTime(e.target.value)} required />
                            </div>
                            <div className="form-group">
                                <label>Duration</label>
                                <select value={sessionDuration} onChange={(e) => setSessionDuration(e.target.value)}>
                                    <option value="30">30 minutes</option>
                                    <option value="45">45 minutes</option>
                                    <option value="60">60 minutes</option>
                                    <option value="90">90 minutes</option>
                                    <option value="120">120 minutes</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Meeting link (optional)</label>
                                <input type="url" placeholder="https://meet.google.com/..." value={meetingLink} onChange={(e) => setMeetingLink(e.target.value)} />
                            </div>
                            <div className="full-width">
                                <button className="primary-btn" type="submit">＋ Schedule Learning Session</button>
                            </div>
                        </form>
                        {requests.filter((request) => request.status === "accepted").length === 0 && (
                            <p className="session-hint">You need an accepted exchange request before scheduling a session.</p>
                        )}
                    </div>

                    <div className="session-list">
                        {sessions.length === 0 ? (
                            <div className="empty-state">
                                <h3>No sessions scheduled yet</h3>
                                <p>Accept an exchange request and schedule your first learning session.</p>
                            </div>
                        ) : sessions.map((session) => {
                            const exchange = session.exchange || {};
                            const partner = exchange.sender?._id === currentUser?._id ? exchange.receiver : exchange.sender;
                            return (
                                <div className="panel session-card" key={session._id}>
                                    <div className="session-card-top">
                                        <div>
                                            <span className="eyebrow">LEARNING SESSION</span>
                                            <h3>Session with {partner?.name || "SkillSwap member"}</h3>
                                            <p>{exchange.skillOffered?.skillName || "Skill exchange"} · {exchange.skillRequested?.skillName || ""}</p>
                                        </div>
                                        <span className={`status-badge ${session.status}`}>{session.status}</span>
                                    </div>
                                    <div className="session-details">
                                        <span>📅 {new Date(session.date).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" })}</span>
                                        <span>🕒 {new Date(session.date).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
                                        <span>⏱ {session.duration || 60} minutes</span>
                                    </div>
                                    {session.meetingLink && (
                                        <a className="session-meeting-link" href={session.meetingLink} target="_blank" rel="noreferrer">Join meeting ↗</a>
                                    )}
                                    {session.status === "scheduled" && (
                                        <div className="session-actions">
                                            <button className="accept-btn" type="button" onClick={() => updateSessionStatus(session._id, "completed")}>✓ Mark Completed</button>
                                            <button className="reject-btn" type="button" onClick={() => updateSessionStatus(session._id, "cancelled")}>Cancel Session</button>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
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
                                        <div className="request-buttons">
                                            <button
                                                className="accept-btn"
                                                onClick={() => openScheduleForm(request._id)}
                                            >
                                                ◷ Schedule Session
                                            </button>
                                            <button
                                                className="secondary-btn"
                                                onClick={() => updateRequest(request._id, "completed")}
                                            >
                                                ✓ Mark Exchange Completed
                                            </button>
                                        </div>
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
                                        <div className="request-buttons">
                                            <button
                                                className="accept-btn"
                                                onClick={() => openScheduleForm(request._id)}
                                            >
                                                ◷ Schedule Session
                                            </button>
                                            <button
                                                className="secondary-btn"
                                                onClick={() => updateRequest(request._id, "completed")}
                                            >
                                                ✓ Mark Exchange Completed
                                            </button>
                                        </div>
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