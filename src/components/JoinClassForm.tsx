import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
    joinClassSchema,
    type JoinClassFormData
} from "../schemas/classroomSchema";

interface Props {
    onJoin: (data: JoinClassFormData) => string | null;
    onCancel: () => void;
}

export default function JoinClassForm({ onJoin, onCancel }: Props) {

    const {
        register,
        handleSubmit,
        setError,
        formState: { errors }
    } = useForm<JoinClassFormData>({
        resolver: zodResolver(joinClassSchema)
    });

    const onSubmit = (data: JoinClassFormData) => {

        const error = onJoin(data);

        if (error) {

            setError("classCode", {
                type: "manual",
                message: error
            });

        }
    };

    return (
        <div className="form-card">

            <h3 className="mb-4">Join Classroom</h3>

            <form onSubmit={handleSubmit(onSubmit)} noValidate>

                <div className="mb-3">

                    <label className="form-label">Class Code</label>

                    <input
                        className={`form-control ${
                            errors.classCode ? "is-invalid" : ""
                        }`}
                        placeholder="Enter 6-character class code"
                        {...register("classCode")}
                    />

                    <div className="invalid-feedback">
                        {errors.classCode?.message}
                    </div>

                </div>

                <div className="alert alert-light border">
                    Demo class code: JAVA01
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
                        Join
                    </button>

                </div>

            </form>

        </div>
    );
}