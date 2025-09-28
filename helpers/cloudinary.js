const cloudinary = require('cloudinary').v2
const multer = require('multer');
const streamifier = require('streamifier')

cloudinary.config({
    cloud_name: "djqnikhav",
    api_key: "381242529641146",
    api_secret: "lRBhFhH2mz2xoSg1qnJ52Fi_HWA"
})

const storage = new multer.memoryStorage()

// async function imageUploadUtil(file) {
//     const result = await cloudinary.uploader.upload(file, {
//         resource_type: "auto"
//     })
//     console.log("RESULT : ", result);
//     // return result;
//     return streamifier(file).pipe(result)
// }

const upload = multer({ storage })


const imageUploadUtil = (fileBuffer) => {
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
            // { folder: "uploads" }, // optional folder
            (error, result) => {
        if (error) reject(error);
        else resolve(result);
    }
    );
    
    streamifier.createReadStream(fileBuffer).pipe(stream);
  });
};

module.exports = { imageUploadUtil, upload }
