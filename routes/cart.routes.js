var path = require("node:path");
var data = require("../data/myData");
var express = require('express');
var router = express.Router();

//dodaj proizvod u kosaricu
router.post('/add/:id', function(req, res, next){
  var proizvod_kosarica;
  const id = decodeURIComponent(req.params.id);
  const proizvod = data.categories.flatMap(x => x.products).find(x => x.name == id);
  if(!proizvod) return res.status(400).send('Krivi proizvod id');
  if(req.session.cart == undefined) req.session.cart = [{...proizvod, count: 1}];
  else if (proizvod_kosarica = req.session.cart.find(x => x.name == proizvod.name)) {
    proizvod_kosarica.count++;
  }
  else req.session.cart.push({...proizvod, count: 1});
  req.session.save(err => {
    console.log(req.session.cart);
    res.send(req.session.cart);
  });
  //console.log(req.session);
  
  //res.send(req.session.cart);
});

//ukloni jedan proizvod iz kosarice
router.delete('/remove/:id', function(req, res, next){
  const id = decodeURIComponent(req.params.id);
  if(req.session.cart == undefined) return res.status(400).send('Prazna kosarica');
  const proizvodIndex = req.session.cart.findIndex(x => x.name == id);
  console.log(req.session.cart);
  if(proizvodIndex === -1) return res.status(400).send('Proizvod nije u kosarici');
  const proizvod = req.session.cart[proizvodIndex];
  proizvod.count--;
  if(proizvod.count <= 0){
    req.session.cart.splice(proizvodIndex, 1);
  }
  req.session.save(err => {
    console.log(req.session.cart);
    res.send(req.session.cart);
  });
});

//posalji kosaricu korisniku
router.get('/getAll', function(req, res, next){
  const cart = req.session.cart;
  console.log(cart);
  res.send(cart);
});

router.get('/', function(req, res, next){
  res.render(path.join(__dirname, '../views/cart.ejs'));
});

module.exports = router;