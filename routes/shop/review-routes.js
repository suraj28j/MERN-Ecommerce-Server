const express = require("express");
const { addProductReviews, getProductReviews } = require("../../controllers/shop/product-review-controller");

router.post('/add', addProductReviews)
router.get('/:productId', getProductReviews)


module.exports = router;