import bcrypt from "bcrypt"
import { User } from "../model/user.model.js"
import jwt from "jsonwebtoken"
import { Profile } from "../model/profile.model.js"
import { uploadOnCloudinary } from "../../util/cloudinary.js"
import { createNotification } from "../controller/notification.controllers.js"
import { sendNotification } from "../app.js" // ADD THIS LINE

export const signIn = async(req,res)=>{
    const {name,email,password,role} = req.body
    
    try {
        if(!name || !email || !password){
            return res.status(400).json({msg:"All fields required"})
        }

        const exist = await User.findOne({email})
        if(exist){
            return res.status(400).json({msg:"Email already exists"})
        }

        const hashPassword = await bcrypt.hash(password,10)
        let user = await User.create({
            name,
            email,
            password:hashPassword,
            role:role
        })
        const userCreated = await User.findById(user._id)

        if(!userCreated){
            return res.status(400).json({msg:"User not Created!"})
        }

        const createProfile = await Profile.create({user:user._id})
        if(!createProfile){
            return res.status(400).json({msg:"profile not created!"})
        }

        const updateUser = await User.findByIdAndUpdate(user._id,{profile:createProfile._id})
        if(!updateUser){
            return res.status(400).json({msg:"User not updated"})
        }

        // ADD NOTIFICATION FOR NEW USER REGISTRATION
        try {
            // Admin users ko notification bhejein new user ke bare mein
            const adminUsers = await User.find({ role: 'admin' });
            
            for (const admin of adminUsers) {
                await createNotification(
                    admin._id,
                    "new_user",
                    "New User Registered",
                    `New user ${name} (${email}) has joined as ${role}`,
                    user._id
                );

                // Real-time notification
                sendNotification(admin._id, {
                    title: "New User Registered",
                    message: `New user ${name} (${email}) has joined as ${role}`,
                    type: "new_user",
                    relatedId: user._id
                });
            }

            // Agar user company hai to welcome notification
            if (role === 'company') {
                await createNotification(
                    user._id,
                    "welcome",
                    "Welcome to Job Portal!",
                    "Your company account has been created successfully. Start posting jobs now!",
                    user._id
                );

                sendNotification(user._id, {
                    title: "Welcome to Job Portal!",
                    message: "Your company account has been created successfully. Start posting jobs now!",
                    type: "welcome",
                    relatedId: user._id
                });
            }

            // Agar user normal user hai to welcome notification
            if (role === 'user') {
                await createNotification(
                    user._id,
                    "welcome", 
                    "Welcome to Job Portal!",
                    "Your account has been created successfully. Start exploring jobs now!",
                    user._id
                );

                sendNotification(user._id, {
                    title: "Welcome to Job Portal!",
                    message: "Your account has been created successfully. Start exploring jobs now!",
                    type: "welcome",
                    relatedId: user._id
                });
            }

        } catch (notifError) {
            console.error("Registration notification error:", notifError);
        }

        return res.status(200).json({msg:"New User Created!"})
    } catch (error) {
        return res.status(500).json({msg:"Server error"})
    }
}

export const login = async (req, res) => {
  const { email, password } = req.body;
  
  try {
    if (!email || !password) {
      return res.status(400).json({ msg: "All fields required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ msg: "User not found!" });
    }

    const comparePassword = await bcrypt.compare(password, user.password);
    if (!comparePassword) {
      return res.status(400).json({ msg: "Invalid password!" });
    }

    
    user.lastLogin = new Date();
    await user.save();

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET || "secret",
      { expiresIn: "1h" }
    );

    res.cookie("access_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });

    // ADD LOGIN NOTIFICATION
    try {
      await createNotification(
        user._id,
        "login",
        "Login Successful",
        `You logged in successfully at ${new Date().toLocaleString()}`,
        user._id
      );

      sendNotification(user._id, {
        title: "Login Successful",
        message: `You logged in successfully at ${new Date().toLocaleString()}`,
        type: "login", 
        relatedId: user._id
      });
    } catch (notifError) {
      console.error("Login notification error:", notifError);
    }

    return res.status(200).json({
      message: "Logged in successfully",
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        lastLogin: user.lastLogin,
      },
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Server error" });
  }
};



export const logout = async(req,res)=>{
    try {
        // ADD LOGOUT NOTIFICATION
        try {
          await createNotification(
            req.user.id,
            "logout",
            "Logout Successful", 
            `You logged out successfully at ${new Date().toLocaleString()}`,
            req.user.id
          );

          sendNotification(req.user.id, {
            title: "Logout Successful",
            message: `You logged out successfully at ${new Date().toLocaleString()}`,
            type: "logout",
            relatedId: req.user.id
          });
        } catch (notifError) {
          console.error("Logout notification error:", notifError);
        }

        res.clearCookie('access_token')
        res.status(200).json({ message: 'Logged out successfully!' })
    } catch (error) {
        return res.status(500).json({msg:"Server error"})
    }
}

export const createProfile = async (req, res) => {
    const { fullname, address, summary, skill, removeResume } = req.body;

    try {
        let avatarUrl;
        let resumeUrl;

        // Handle avatar upload
        if (req.files?.avatar?.[0]) {
            const avatar = req.files.avatar[0];
            const uploadAvatar = await uploadOnCloudinary(avatar.buffer);

            if (!uploadAvatar?.url) {
                return res.status(400).json({ 
                    success: false,
                    msg: "Avatar upload failed!" 
                });
            }
            avatarUrl = uploadAvatar.url;
        }

        // Handle resume upload
        if (req.files?.resume?.[0]) {
            const resume = req.files.resume[0];
            const uploadResume = await uploadOnCloudinary(resume.buffer);

            if (!uploadResume?.url) {
                return res.status(400).json({ 
                    success: false,
                    msg: "Resume upload failed!" 
                });
            }
            resumeUrl = uploadResume.url;
        }

        
        if (fullname) {
            await User.findByIdAndUpdate(
                req.user.id,
                { name: fullname }, 
                { new: true }
            );
        }

        let profile = await Profile.findOne({ user: req.user.id });

        const profileData = {
            fullname: fullname || profile?.fullname || "",
            address: address || profile?.address || "",
            summary: summary || profile?.summary || "",
            skill: skill || profile?.skill || [],
            ...(avatarUrl && { avatar: avatarUrl }),
            ...(resumeUrl && { resume: resumeUrl }),
            ...(removeResume === "true" && { resume: "" })
        };

        const isNewProfile = !profile;

        if (!profile) {
            profile = await Profile.create({
                user: req.user.id,
                ...profileData
            });
        } else {
            profile = await Profile.findOneAndUpdate(
                { user: req.user.id },
                profileData,
                { new: true, runValidators: true }
            );
        }

        // ADD PROFILE CREATION/UPDATE NOTIFICATION
        try {
          await createNotification(
            req.user.id,
            "profile_update",
            isNewProfile ? "Profile Created" : "Profile Updated",
            isNewProfile 
              ? "Your profile has been created successfully" 
              : "Your profile has been updated successfully",
            profile._id
          );

          sendNotification(req.user.id, {
            title: isNewProfile ? "Profile Created" : "Profile Updated",
            message: isNewProfile 
              ? "Your profile has been created successfully" 
              : "Your profile has been updated successfully",
            type: "profile_update",
            relatedId: profile._id
          });
        } catch (notifError) {
          console.error("Profile notification error:", notifError);
        }

        return res.status(200).json({
            success: true,
            msg: profile ? "Profile updated successfully" : "Profile created successfully",
            profile: profile
        });

    } catch (error) {
        console.error("Profile error:", error);
        return res.status(500).json({
            success: false,
            msg: "Server error",
            error: error.message
        });
    }
};

export const getUserInfo = async(req,res)=>{
    try {
        const user = await User.findById(req.user.id).populate("profile").select("-password")

        if(!user){
            return res.status(404).json({msg:"user not Found!"})
        }

        res.status(200).json({
            user: {
                _id: user._id,
                name: user.name, 
                email: user.email,
                role: user.role,
                profile: user.profile
            }
        })
    } catch (error) {
        return res.status(500).json({msg:"Server error"})
    }
}

export const getAllUsers = async (req, res) => {
  try {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const users = await User.find().select("-password").populate("profile");

    
    const activeUsers = users.filter(user => user.lastLogin && user.lastLogin > sevenDaysAgo);

    res.status(200).json({
      success: true,
      total: users.length,
      active: activeUsers.length,
      data: users,
    });
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({
      success: false,
      msg: "Server error while fetching users",
    });
  }
};