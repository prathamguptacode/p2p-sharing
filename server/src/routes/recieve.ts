import express, { RequestHandler } from "express"
import { recieve } from "../controller/recieve"
import upload from "../multer/multer"

const router = express.Router()

const progress_middleware: RequestHandler = (req, res, next) => {
  let progress = 0;
  const file_size = Number(req.headers["content-length"]);

  // set event listener
  req.on("data", (chunk) => {
    progress += chunk.length;
    const percentage = Math.round((progress / file_size) * 100);
    console.log("Recieving files => " + percentage + "%")
  });

  next();
}
router.post('/', upload.array('p2p'), recieve)

export default router
