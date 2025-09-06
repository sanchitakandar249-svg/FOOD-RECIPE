const express = require('express');
const router = express.Router();
const { AddRecipe, getRecipe, getRecipeById, updateRecipe, deleteRecipe } = require('../controller/recipe');
const multer = require('multer');
const verifyToken = require('../middleware/auth');

// Multer storage setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, './public/images'),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage: storage });

// Routes
router.get('/', getRecipe);
router.get('/:id', getRecipeById);
router.post('/', upload.single('file'),verifyToken, AddRecipe); 
router.put('/:id', upload.single('file'),updateRecipe);
router.delete('/:id', deleteRecipe);

module.exports = router;
