const Recipe = require("../model/recipe");
const multer = require('multer');

const storage = multer.diskStorage({
  destination: function(req,file,cb){
    cb(null, './public/images');
  },
  filename: function (req,file,cb){
    const filename = Date.now() + '-' + file.fieldname;
    cb(null, filename)
  }
})

const upload = multer({storage: storage});

const getRecipe = async (req, res) => {
  const recipes = await Recipe.find();
  res.json(recipes);
}

const getRecipeById =async (req, res) => {
 const recipe = await Recipe.findById(req.params.id);
 if (!recipe) {
   return res.status(404).send('Recipe not found');
 }
 res.json(recipe);
}

const AddRecipe = async (req, res) => {
  console.log(req.user);
    try {
        const { title, ingredients, instructions, time } = req.body;

        if (!title || !ingredients || !instructions || !time || !req.file) {
            return res.status(400).send('All fields are required');
        }

        const newRecipe = await Recipe.create({
            title,
            ingredients: JSON.parse(ingredients), // stringify করা array parse করতে হবে
            instructions,
            time,
            coverImage: req.file.filename,createdBy:req.user.id
        });

        res.json(newRecipe);
    } catch (error) {
        console.error(error);
        res.status(500).send('Server error');
    }
}


const updateRecipe = async (req, res) => {
  const { title, ingredients, instructions, coverImage } = req.body;
  let recipe = await Recipe.findById(req.params.id);
  try {
    if (recipe) {
      let coverImage = req.file?.filename ? req.file?.filename : recipe.coverImage;
      await Recipe.findByIdAndUpdate(req.params.id, { title, ingredients, instructions, coverImage }, { new: true });
      res.json({ title, ingredients, instructions, coverImage });
    } else {
      res.status(404).send('Recipe not found');
    }

  } catch (error) {
    res.status(500).send('Server error');
  }
  
}

const deleteRecipe =async (req, res) => {
  try {
   await Recipe.deleteOne({_id:req.params.id});
   res.json({ message: 'Recipe deleted successfully' });
  } catch (error) {
    return res.status(500).send('Server error');
  }
}

module.exports = {
  getRecipe,
  getRecipeById,
  AddRecipe,
  updateRecipe,
  deleteRecipe,
  upload
};