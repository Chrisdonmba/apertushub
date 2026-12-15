route = require("express").Router();

const pageCont = require("../controller/pageCont");

route.get("/", pageCont.get_home);




module.exports = route;


