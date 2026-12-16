export const createProductController = async (req, res) => { 
    console.dir(req.productData, {
        depth: null,
        colors: true,
    });
    console.log(req.productFiles);

    return res.status(201).json({
        message: "Product created successfully",
        success: true,
    })
}