import User from "../models/userModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const generatrToken = (res, userId) => {
  const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: "30d",
  });

  res.cookie("jwt", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV !== "development",
    sameSite: "strict",
    maxAge: 30 * 24 * 60 * 1000,
  });
};

export const register = async (req, res) => {
    const { name , email, password} = req.body;

    try {
        const userExist = await User.findOne( {email} );

        if(userExist) {return res.status(400).json({message : "User already exist"})};
        
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const user = await User.create({
            name,
            email,
            password : hashedPassword,
        });

        generatrToken(res, user._id);
        res.status(201).json({
            _id : user._id,
            name: user.name,
            email : user.email,
        })

    } catch (error) {
        res.status(500).json({ message : error.message});
    }


};


export const login = async (req, res) => {
    const {email, password} = req.body;
    console.log(req.body);
    

    try {
        const user = await User.findOne({email});
        if(!user || !(await bcrypt.compare(password, user.password))) {
           return res.status(401).json({ message : "Invalid email or password"})
        };

        generatrToken(res, user._id);
        res.json({
            _id : user._id,
            name : user.name,
            email: user.email,
        });

    } catch (error) {
        res.status(500).json({message : error.message});
    }
};

export const logout = async (req, res) => {
    res.cookie("jwt", "", {
        httpOnly : true,
        expires : new Date(0),
    });

    res.json({message : "Logged out successfully!"})
};
