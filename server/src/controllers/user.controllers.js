import UserModel from "../models/user.model.js";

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


