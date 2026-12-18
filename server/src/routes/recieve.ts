import express from "express"
import { recieve } from "../controller/recieve"
import upload from "../multer/multer"

const router = express.Router()

router.post('/', upload.array('p2p'), recieve)

export default router
