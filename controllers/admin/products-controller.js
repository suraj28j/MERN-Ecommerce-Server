const { imageUploadUtil } = require("../../helpers/cloudinary");

// const handleImageUpload = async (req, res) => {
//     try {
//         const b64 = Buffer.from(req.file.buffer).toString('base64');
//         const url = "data:" + req.file.mimetype + ";base64, " + b64;
//         const result = await imageUploadUtil(url);
//         res.json({ success: true, result })
//     } catch (error) {
//         console.log("Error : ", error);
//         res.json({ success: false, message: "Error occured" })
//     }
// }

const handleImageUpload = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "No file uploaded" });
    }

    const result = await imageUploadUtil(req.file.buffer);
    res.json({ success: true, result });
  } catch (error) {
    console.error("Error : ", error);
    res.status(500).json({ success: false, message: "Error occurred", error: error.message });
  }
};

module.exports = { handleImageUpload };
