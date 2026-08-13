import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },

    email: {
      type: String,
      required: true,
      unique: true
    },

    password: {
      type: String,
      required: true
    },

    gender: {
      type: String,
      required: true
    },

    degree: {
      type: String,
      required: true
    },

    hobbies: {
      type: [String],
      default: []
    }
  },
  { timestamps: true }
);

const Student = mongoose.model("Student4", studentSchema);

export default Student;