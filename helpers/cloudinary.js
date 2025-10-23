const cloudinary = require('cloudinary').v2;
const multer = require('multer');

cloudinary.config({
    cloud_name: "djqnikhav",
    api_key: "381242529641146",
    api_secret: "lRBhFhH2mz2xoSg1qnJ52Fi_HWA"
})

const storage = new multer.memoryStorage();

async function imageUploadUtil(file) {
    const result = await cloudinary.uploader.upload(file, {
        resource_type: "auto",
    });
    // console.log("imageUploadUtil Result : ",result);
    return result;
}

const upload = multer({ storage });
upload.single()

module.exports = { upload, imageUploadUtil };
