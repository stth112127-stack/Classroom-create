import { useState, useEffect } from "react";

import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

import ClassRoomForm from "./components/ClassRoomForm";
import JoinClassForm from "./components/JoinClassForm";
import ClassRoomCard from "./components/ClassRoomCard";

import type { ClassRoom } from "./types/ClassRoom";

import type {
    ClassRoomFormData,
    JoinClassFormData
} from "./schemas/classroomSchema";

const availableClasses: ClassRoom[] = [
    {
        id: "101",
        className: "Java Programming",
        classCode: "JAVA01",
        section: "A",
        subject: "Java",
        room: "Room 101",
        role: "student"
    }
];

function App() {

    const [classRooms, setClassRooms] = useState<ClassRoom[]>(() => {
        try {
            return JSON.parse(
                localStorage.getItem("classrooms") || "[]"
            );
        } catch {
            return [];
        }
    });

    const [page, setPage] = useState<
        "dashboard" | "create" | "join"
    >("dashboard");

    const [filter, setFilter] = useState<
        "all" | "teacher" | "student"
    >("all");

    const [search, setSearch] = useState("");

    useEffect(() => {
        localStorage.setItem(
            "classrooms",
            JSON.stringify(classRooms)
        );
    }, [classRooms]);

    const teachingCount = classRooms.filter(
        item => item.role === "teacher"
    ).length;

    const enrolledCount = classRooms.filter(
        item => item.role === "student"
    ).length;

    const filteredClasses = classRooms.filter(item => {

        const matchesRole =
            filter === "all" || item.role === filter;

        const keyword = search.trim().toLowerCase();

        const matchesSearch =
            item.className.toLowerCase().includes(keyword) ||
            item.subject.toLowerCase().includes(keyword) ||
            item.classCode.toLowerCase().includes(keyword);

        return matchesRole && matchesSearch;
    });

    // Create Classroom

    const handleCreate = (data: ClassRoomFormData) => {

        let classCode: string;

        do {
            classCode = crypto.randomUUID()
                .replace(/-/g, "")
                .slice(0, 6)
                .toUpperCase();

        } while (
            [...classRooms, ...availableClasses].some(
                item => item.classCode === classCode
            )
        );

        const newClassRoom: ClassRoom = {
            ...data,
            id: crypto.randomUUID(),
            classCode,
            role: "teacher"
        };

        setClassRooms(previous => [
            ...previous,
            newClassRoom
        ]);

        setFilter("all");
        setSearch("");
        setPage("dashboard");
    };

    // Join Classroom

    const handleJoin = (
        data: JoinClassFormData
    ): string | null => {

        const alreadyJoined = classRooms.some(
            item => item.classCode === data.classCode
        );

        if (alreadyJoined) {
            return "You already have access to this classroom";
        }

        const foundClass = availableClasses.find(
            item => item.classCode === data.classCode
        );

        if (!foundClass) {
            return "Classroom not found";
        }

        setClassRooms(previous => [
            ...previous,
            { ...foundClass, role: "student" }
        ]);

        setFilter("all");
        setSearch("");
        setPage("dashboard");

        return null;
    };

    const showClasses = (
        selectedFilter: "all" | "teacher" | "student"
    ) => {
        setFilter(selectedFilter);
        setSearch("");
        setPage("dashboard");
    };

    return (
        <div className="app-layout">

            {/* Sidebar */}

            <aside className="sidebar">

                <div className="brand">

                    <div className="brand-logo">C</div>

                    <div>
                        <h4>Classroom</h4>
                        <span>Learning Workspace</span>
                    </div>

                </div>

                <div className="navigation">

                    <div className="nav-title">WORKSPACE</div>

                    <button
                        className={`nav-item ${
                            page === "dashboard" && filter === "all"
                                ? "active"
                                : ""
                        }`}
                        onClick={() => showClasses("all")}
                    >
                        <span>All Classrooms</span>
                        <span className="nav-count">
                            {classRooms.length}
                        </span>
                    </button>

                    <button
                        className={`nav-item ${
                            page === "dashboard" && filter === "teacher"
                                ? "active"
                                : ""
                        }`}
                        onClick={() => showClasses("teacher")}
                    >
                        <span>Teaching</span>
                        <span className="nav-count">
                            {teachingCount}
                        </span>
                    </button>

                    <button
                        className={`nav-item ${
                            page === "dashboard" && filter === "student"
                                ? "active"
                                : ""
                        }`}
                        onClick={() => showClasses("student")}
                    >
                        <span>Enrolled</span>
                        <span className="nav-count">
                            {enrolledCount}
                        </span>
                    </button>

                </div>

            </aside>

            {/* Main Workspace */}

            <div className="main-area">

                {/* Navbar */}

                <header className="dashboard-header">

                    <h5 className="mb-0">
                        Classroom Workspace
                    </h5>

                    <div className="header-actions">

                        <button
                            className="btn btn-outline-primary"
                            onClick={() => setPage("join")}
                        >
                            Join Class
                        </button>

                        <button
                            className="btn btn-primary"
                            onClick={() => setPage("create")}
                        >
                            + Create Class
                        </button>

                    </div>

                </header>

                <main className="dashboard-content">

                    {/* Dashboard */}

                    {page === "dashboard" && (

                        <>

                            <div className="welcome-banner">

                                <div>

                                    <h2>My Classroom Workspace</h2>

                                    <p>
                                        Manage your teaching and learning
                                        activities in one place.
                                    </p>

                                    <div className="d-flex flex-wrap gap-2">

                                        <button
                                            className="btn btn-light"
                                            onClick={() => setPage("create")}
                                        >
                                            + Create Classroom
                                        </button>

                                        <button
                                            className="btn btn-outline-light"
                                            onClick={() => setPage("join")}
                                        >
                                            Join Classroom
                                        </button>

                                    </div>

                                </div>

                                <div className="welcome-art" aria-hidden="true">
                                    <div className="art-card art-card-back"></div>
                                    <div className="art-card art-card-front">
                                        <div className="art-line"></div>
                                        <div className="art-line short"></div>
                                        <div className="art-dots">
                                            <span></span>
                                            <span></span>
                                            <span></span>
                                        </div>
                                    </div>
                                </div>

                            </div>

                            {/* Summary */}

                            <div className="stats-grid">

                                <button
                                    className="stat-card"
                                    onClick={() => showClasses("all")}
                                >
                                    <span>Total Classrooms</span>
                                    <h2>{classRooms.length}</h2>
                                </button>

                                <button
                                    className="stat-card"
                                    onClick={() => showClasses("teacher")}
                                >
                                    <span>Teaching</span>
                                    <h2>{teachingCount}</h2>
                                </button>

                                <button
                                    className="stat-card"
                                    onClick={() => showClasses("student")}
                                >
                                    <span>Enrolled</span>
                                    <h2>{enrolledCount}</h2>
                                </button>

                            </div>

                            {/* Classroom List */}

                            <div className="classroom-heading">

                                <div>

                                    <h3>
                                        {filter === "teacher"
                                            ? "Teaching Classes"
                                            : filter === "student"
                                                ? "Enrolled Classes"
                                                : "All Classrooms"}
                                    </h3>

                                    <p className="text-muted mb-0">
                                        {filteredClasses.length} classrooms
                                    </p>

                                </div>

                                <input
                                    className="form-control search-input"
                                    type="search"
                                    aria-label="Search classrooms"
                                    placeholder="Search classrooms..."
                                    value={search}
                                    onChange={event =>
                                        setSearch(event.target.value)
                                    }
                                />

                            </div>

                            {filteredClasses.length === 0 ? (

                                <div className="empty-state">

                                    <div className="empty-icon">+</div>

                                    <h4>No classrooms found</h4>

                                    <p className="text-muted">
                                        {classRooms.length === 0
                                            ? "Create or join your first classroom."
                                            : "Try another search or filter."}
                                    </p>

                                    {classRooms.length === 0 ? (
                                        <button
                                            className="btn btn-primary"
                                            onClick={() => setPage("create")}
                                        >
                                            Create Classroom
                                        </button>
                                    ) : (
                                        <button
                                            className="btn btn-outline-primary"
                                            onClick={() => showClasses("all")}
                                        >
                                            View All Classrooms
                                        </button>
                                    )}

                                </div>

                            ) : (

                                <div className="row g-4">

                                    {filteredClasses.map(classroom => (

                                        <ClassRoomCard
                                            key={classroom.id}
                                            classroom={classroom}
                                        />

                                    ))}

                                </div>

                            )}

                        </>

                    )}

                    {/* Create Form */}

                    {page === "create" && (

                        <ClassRoomForm
                            onCreate={handleCreate}
                            onCancel={() => setPage("dashboard")}
                        />

                    )}

                    {/* Join Form */}

                    {page === "join" && (

                        <JoinClassForm
                            onJoin={handleJoin}
                            onCancel={() => setPage("dashboard")}
                        />

                    )}

                </main>

            </div>

        </div>
    );
}

export default App;