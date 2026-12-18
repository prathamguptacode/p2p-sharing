import multer from "multer"

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'shared/')
  },
  filename: (req, file, cb) => {
    const dateStr = new Date().toUTCString()
    cb(null, dateStr + file.originalname)
  }
})

const upload = multer({ storage })

export default upload
