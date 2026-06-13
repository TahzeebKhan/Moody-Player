const ImageKit = require("imagekit");

const imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
});

function uploadFile(file) {
  return new Promise((resolve, reject) => {
    imagekit.upload(    
        {
            file: file.buffer, // the file buffer
            fileName: file.originalname, // the original name of the file
            folder: "/songs", // the folder in which the file will be stored (optional)
        },
        (error, result) => {
            if (error) {
                reject(error);
            } else {
                resolve(result);
            }       
        }
    );
  });}

module.exports = {
  uploadFile,
};