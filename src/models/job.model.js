import mongoose ,{Schema} from "mongoose";

const jobSchema  = new Schema({
    recruiter:{
        type:Schema.Types.ObjectId,
        ref:"User",
        required: true
    },
    title:{
        type:String,
        required:true,
        trim: true,
        index: true
    },
    description:{
        type: String,
        required: true,
        trim: true
    },
    requiredSkills:{
        type: [String],
        required: true
    },
    experienceLevel:{
        type: String,
        enum: ["Fresher", "Junior", "Mid", "Senior"],
        default: "Fresher"
    },
    companyName:{
        type: String,
        required: true,
        trim: true
    },
    location:{
        type: String,
        trim: true
    },
    salaryRange:{
        type: String,
        trim: true
    }
},{timestamps:true})

export const Job = mongoose.model("Job",jobSchema)