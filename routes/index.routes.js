var path = require("node:path");
var data = require("../data/myData");
var express = require('express');
var router = express.Router();

router.get('/', function(req, res, next){
  res.redirect('/home');
})

module.exports = router;