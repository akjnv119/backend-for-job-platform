import mongoose ,{Schema} from "mongoose";

const resumeSchema = new Schema({
    userId :{
        type:Schema.Types.ObjectId,
        ref:"User",
        required:true,
        index:true
    },
    fileName:{
        type:String,
        required: true,
        trim: true
    },
    fileUrl: {
        type: String,
        trim: true
    },
    text: {
        type: String,
        required: true
    },
    atsScore: {
        type: Number,
        default: 0
    },
    grammarSuggestions: {
        type: [String],
        default: []
    },
    skillSuggestions: {
        type: [String],
        default: []
    },
    analyzedAt: {
        type: Date,
        default: Date.now
    }
},{timestamps:true})


export const Resume = mongoose.model("Resume", resumeSchema)