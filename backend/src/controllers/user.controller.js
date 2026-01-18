import { User } from "../models/user.model.js";

const registerUser = async (req, res) => {
    try {
        const { username, password, email } = req.body;
        // basic validation
        if(!username || !password || !email){
            return res.status(400).json({ message: "All fields are required" });
        }
        // check if user exists
        const existing = await User.findOne({ email: email.toLowerCase() });
        if(existing){
            return res.status(400).json({ message: "User already exists" });
        }
        // create a user
        const user = await User.create(
            {
                username,
                email: email.toLowerCase(),
                password,
                loggedIn: false,
            }
        );
        res.status(201).json({message:'user register',
            user:{id: user._id,username:user.username,email:user.email}
        });
    } catch (error) {
        res.status(500).json({ message:'Internal server error', error: error.message });
    }
}
const loginUser = async (req, res) => {
 try {
    // checking if the user existing
    const { email,password } = req.body;
    const user = await User.findOne({ email: email.toLowerCase() });
    if(!user) return res.status(404).json({ message: "User does not exist" });

    // compare password
    const isMatch = await user.comparePassword(password);
    if(!isMatch) return res.status(400).json({ message: "Incorrect password" });

    res.status(200).json({message:'user login',
        user:{id: user._id,username:user.username,email:user.email}
    });
 } catch (error) {
    
 }
}
const logoutUser = async (req, res) => {
    try {
       const {email} = req.body;
       const user = await User.findOne({ email: email.toLowerCase() });
       if(!user) return res.status(404).json({ message: "User does not exist" });
       res.status(200).json({message:'user logout'});
    } catch (error) {
        res.status(500).json({ message:'Internal server error', error: error.message });
    }
}
 export { registerUser,loginUser,logoutUser }