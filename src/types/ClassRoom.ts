export interface ClassRoom {
    id: string;
    className: string;
    classCode: string;
    section: string;
    subject: string;
    room: string;
    role: "teacher" | "student";
}