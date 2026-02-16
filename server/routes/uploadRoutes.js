import express from 'express'
import multer from 'multer'
import { storage } from '../config/cloudinary.js'
import { protect, admin } from '../middleware/authMiddleware.js'

const router = express.Router()
const upload = multer({ storage })

router.post('/', protect, admin, upload.single('image'), (req, res) => {
    res.send({
        message: 'Image uploaded',
        image: req.file.path,
    })
})

export default router
