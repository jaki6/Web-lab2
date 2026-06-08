var path = require("node:path");
var data = require("../data/myData");
var express = require('express');
var router = express.Router();

router.get('/', function (req, res, next) {
  res.render(path.join(__dirname, "../views/home.ejs"), {
    categories: data.categories,
    active_cat: "Bubnjevi",
  });
});
//posalji sve kategorije stranice
router.get('/getCategories', function(req, res, next){
  let categories = data.categories.map(({name, image}) => ({name, image}));
  res.send(categories);
});

//posalji sve proizvode za neku kategoriju
router.get('/getProducts/:id', function(req, res, next){
  const name = decodeURIComponent(req.params.id).toLowerCase();
  const cat = data.categories.find(c => c.name.toLowerCase() === name);
  if (!cat) return res.status(400).send('Kriva kategorija');
  res.send(cat.products);
});

router.get('/getProductCategory/:id', function(req, res, next){
  console.log('eeeeeee');
  for (const category of data.categories) {
    const product = category.products.find((x) => x.name === req.params.id);
    if (product) {
      res.send(category.name);
    }
  }
  //res.status(400).send('nope');
});

module.exports = router;