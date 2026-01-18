import mongoose, {Schema} from "mongoose";
const postSchema = new Schema(
    {
        name:{
            type: String,
            required: true,
            unique: true,
            trim: true,
            minLength: 3,
            maxLength: 20
        },
        description:{
            type: String,
            required: true,
            trim: true,
            minLength: 6,
            maxLength: 50
        },
        age:{
            type: Number,
            required: true,
            trim: true,
            min: 1,
            max: 150
        }
    },
    {
        timestamps: true,
    }
)

export const Post = mongoose.model('Post', postSchema);