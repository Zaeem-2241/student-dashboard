import mongoose from "mongoose";

const studentModels = mongoose.Schema(
    {
        name : {
            type : String,
            required : true,
        },
        email : {
            type : String,
            required : true,
        },
        age : {
            type : Number,
            required : true,
        },
        grade : {
            type : String,
            required : true,
        },
        subject : {
            type : String,
            required : true,
        }
    },
    { timestamps : true}
);

const Student = mongoose.model("Student", studentModels);
export default Student;