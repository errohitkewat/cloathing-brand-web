export const createProductController = async (req, res) => { 
    console.log(req.body);
    console.log(req.files);

    return res.status(201).json({
        message: "Product created successfully",
        success: true,
    })
}