import type { ClassRoom } from "../types/ClassRoom";

interface Props {
    classroom: ClassRoom;
}

export default function ClassRoomCard({ classroom }: Props) {

    return (
        <div className="col-md-6 col-lg-4">

            <div className="classroom-card">

                <div
                    className={`classroom-banner ${
                        classroom.role === "teacher"
                            ? "teacher-banner"
                            : "student-banner"
                    }`}
                >

                    <h4>{classroom.className}</h4>

                    <p>{classroom.section || "No section"}</p>

                    <span className="badge bg-light text-dark">

                        {classroom.role === "teacher"
                            ? "Teacher"
                            : "Student"}

                    </span>

                </div>

                <div className="classroom-body">

                    <p>
                        <strong>Subject:</strong>{" "}
                        {classroom.subject || "-"}
                    </p>

                    <p>
                        <strong>Room:</strong>{" "}
                        {classroom.room || "-"}
                    </p>

                    <hr />

                    <div className="d-flex justify-content-between">

                        <span>Class Code</span>

                        <strong>{classroom.classCode}</strong>

                    </div>

                </div>

            </div>

        </div>
    );
}