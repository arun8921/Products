const express = require("express");
const router = express.Router();

const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");

const validate = require("../middleware/validate");
const {
  createProductRules,
  updateProductRules,
  idParamRule,
} = require("../validators/productValidator");

router.route("/").get(getProducts).post(createProductRules, validate, createProduct);

router
  .route("/:id")
  .get(idParamRule, validate, getProductById)
  .put(updateProductRules, validate, updateProduct)
  .delete(idParamRule, validate, deleteProduct);

//AI description generator 
router.post('/generate-description',async(req,res)=>{
    const {productName,keywords} = req.body
    const prompt = `Write a compelling 2-3 sentence ecommerce product 
    description for:
    product: ${productName}
    keywords:${keywords}
    Tone:persuasive,concise,no markdown.`

    try{
        const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${process.env.GEMINI_MODEL}:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }]
        })
      }
    );
     const data = await response.json();
    const description = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    res.json({description})
      console.log(response.status)
    } catch(error){
      console.log(error)
      res.status(500).json({error:error.message})
    }

})

module.exports = router;
