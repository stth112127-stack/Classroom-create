import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
    classroomSchema,
    type ClassRoomFormData
} from "../schemas/classroomSchema";

interface Props {
    onCreate: (data: ClassRoomFormData) => void;
    onCancel: () => void;
}

export default function ClassRoomForm({ onCreate, onCancel }: Props) {

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm<ClassRoomFormData>({
        resolver: zodResolver(classroomSchema),

        defaultValues: {
            className: "",
            section: "",
            subject: "",
            room: ""
        }
    });

    const onSubmit = (data: ClassRoomFormData) => {

        onCreate(data);
    };

    return (
        <div className="form-card">

            <h3 className="mb-4">Create Classroom</h3>

            <form onSubmit={handleSubmit(onSubmit)} noValidate>

                <div className="mb-3">

                    <label className="form-label">
                        Class Name *
                    </label>

                    <input
                        className={`form-control ${
                            errors.className ? "is-invalid" : ""
                        }`}
                        placeholder="Enter class name"
                        {...register("className")}
                    />

                    <div className="invalid-feedback">
                        {errors.className?.message}
                    </div>

                </div>

                <div className="mb-3">

                    <label className="form-label">Section</label>

                    <input
                        className="form-control"
                        placeholder="Enter section"
                        {...register("section")}
                    />

                </div>

                <div className="mb-3">

                    <label className="form-label">Subject</label>

                    <input
                        className="form-control"
                        placeholder="Enter subject"
                        {...register("subject")}
                    />

                </div>

                <div className="mb-3">

                    <label className="form-label">Room</label>

                    <input
                        className="form-control"
                        placeholder="Enter room"
                        {...register("room")}
                    />

                </div>

                <div className="d-flex justify-content-end gap-2">

                    <button
                        type="button"
                        className="btn btn-outline-secondary"
                        onClick={onCancel}
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        className="btn btn-primary"
                    >
                        Create
                    </button>

                </div>

            </form>

        </div>
    );
}