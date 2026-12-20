import { z } from "zod";

export const classroomSchema = z.object({

    className: z.string()
        .trim()
        .min(1, "Class name is required")
        .max(100, "Class name is too long"),

    section: z.string().trim(),

    subject: z.string().trim(),

    room: z.string().trim()

});

export const joinClassSchema = z.object({

    classCode: z.string()
        .trim()
        .min(6, "Class code must have 6 characters")
        .max(6, "Class code must have 6 characters")
        .regex(/^[A-Za-z0-9]+$/, "Invalid class code")
        .toUpperCase()

});

export type ClassRoomFormData = z.infer<typeof classroomSchema>;

export type JoinClassFormData = z.infer<typeof joinClassSchema>;