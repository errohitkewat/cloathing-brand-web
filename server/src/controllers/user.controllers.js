import { deleteImage, uploadImage } from "../../services/storage.service.js";
import UserModel from "../models/user.model.js";


// Update user address controller
export const updateAddress = async (req, res) => { 
    try {
        const { street, city, state, pincode } = req.body;
        const { id, role } = req.user;

        const user = await UserModel.findById(id);

        if (!user) { 
            return res.status(404).json({
                success: false,
                message: "User not found",
            })
        }

        const updatedUser = await UserModel.findByIdAndUpdate(id, {
            $set: {
                address: {
                    street,
                    city,
                    state,
                    pincode,
                }
            }
        }, {
            returnDocument: "after",
            runValidators: true,
        });


        return res.status(201).json({
            success: true,
            message: "Address updated successfully",
            user: updatedUser,
        })
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        })    
    }
}



// update User profile name and phone controller 
export const updateUserProfile = async (req, res) => { 
    try {
        const { name, phone } = req.body;
        const { id } = req.user;

        const updates = {};
        if (name !== undefined) updates.name = name;
        if (phone !== undefined) updates.phone = phone;

        if (Object.keys(updates).length === 0) { 
            return res.status(400).json({
                success: false,
                message: "Nothing to update",
            })
        }

        const user = await UserModel.findByIdAndUpdate(
            id,
            { $set: updates },
            {
                returnDocument: "after",
                runValidators: true,
            }
        );

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        return res.status(201).json({
            success: true,
            message: "Profile updated successfully",
            user: user,
        })
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        })
    }
}





export const updateAvatar = async (req, res) => { 
    let uploaded;

    try {
        const { id } = req.user;
        const avatarImg = req.file;


        if (!avatarImg) { 
            return res.status(400).json({
                success: false,
                message: "Please select a photo",
            })
        }

        const user = await UserModel.findById(id);

        if (!user) { 
            return res.status(404).json({
                success: false,
                message: "User not found",
            })
        }

        const oldFileId = user.avatar?.fileId;

        uploaded = await uploadImage(avatarImg, "/clothing-brand/avatars");

        const updatedUser = await UserModel.findByIdAndUpdate(id, {
            $set: {
                avatar: uploaded,
            }
        }, {
            returnDocument: "after",
        });

        if (oldFileId) { 
            deleteImage(oldFileId).catch(console.error);
        }

        return res.status(200).json({
            success: true,
            message: "Avatar updated successfully",
            avatar: updatedUser.avatar,
        })
    }
    catch (error) {
        if (uploaded) { 
            await deleteImage(uploaded.fileId).catch(console.error);
        }

        return res.status(500).json({
            success: false,
            message: "Internal server error",
        })
    }
}

