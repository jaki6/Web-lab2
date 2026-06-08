const express = require("express");
var session = require("express-session");
const fileStore = require('session-file-store')(session)
var fs = require("node:fs");
const { get } = require("node:http");
var path = require("node:path");
var app = express();
var data = require("./data/mydata");
const port = 80;

app.set("view engine", "ejs");

// set views for error and 404 pages
app.set("views", path.join(__dirname, "views"));

app.response.message = function (msg) {
  // reference `req.session` via the `this.req` reference
  var sess = this.req.session;
  // simply add the msg to an array for later
  sess.messages = sess.messages || [];
  sess.messages.push(msg);
  return this;
};
//public routes
app.use("/assets/fonts", express.static(path.join(__dirname, "public/fonts")));
app.use(
  "/assets/images",
  express.static(path.join(__dirname, "public/images")),
);
app.use("/styles", express.static(path.join(__dirname, "public/styles")));
app.use("/scripts", express.static(path.join(__dirname, "public/scripts")));
//app.use(express.urlencoded({ extended: true }))
app.use(
  session({
    secret: 'tajna',
    resave: false,
    store: new fileStore(),
    saveUninitialized: true,
  })
);

app.use(function (req, res, next) {
  console.log(req.originalUrl);
  next();
});
/*
app.use('/home', function(req, res, next){
  res.render(path.join(__dirname, 'views/home.ejs'), {categories: data.categories, active_cat: 'Bubnjevi'})
});
*/

//routes
var dir = path.join(__dirname, "routes");
fs.readdirSync(dir, { recursive: true }).forEach(function (name) {
  var file = path.join(dir, name);
  //console.log(name);
  name = name.split(".routes.");
  if (name[1] != "js") return;
  name = name[0].replaceAll("\\", "/");
  //console.log(name);
  var obj = require(file);
  var method;
  var handler;
  var url;
  url = "/" + name;
  if (name == "index") url = "/";
  console.log(name, obj.stack.map(x => x.route.path));
  app.use(url, obj)
});

app.use(function (err, req, res, next) {
  // log it
  if (!module.parent) console.error(err.stack);

  // error page
  //res.status(500).render('5xx');
});

// assume 404 since no middleware responded

app.use(function (req, res, next) {
  res
    .status(404)
    .render(path.join(__dirname, "views/404.ejs"), { url: req.originalUrl });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
