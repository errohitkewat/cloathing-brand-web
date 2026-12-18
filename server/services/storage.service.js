import ImageKit, { toFile }  from "@imagekit/nodejs"
import { config } from "../src/config/config.js";


// Creating Imagekit Client 
const client = new ImageKit({
    privateKey: config.IMAGEKIT_PRIVATE_KEY,
});

// Uploads the images in imagekit 
export const uploadImage = async (file, folder = "/clothing-brand/products-images") => {
    const response = await client.files.upload({
        file: await toFile(file.buffer, file.originalname),
        fileName: file.originalname,
        folder,
    })

    return { url: response.url, fileId: response.fileId};
};


//  deletes the uploaded images from the imagekit using fileId
export const deleteImage = (fileId) => client.files.delete(fileId);
