
export const validateSeller = async (req, res, next) => {
    const { id, role } = req.user;

    if (role !== "seller") {
        return res.status(403).json({
            success: false,
            message: "User is not authorized to perform this operation",
        })
    }

    next();
};