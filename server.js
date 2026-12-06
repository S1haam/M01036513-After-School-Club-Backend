// imports the express module
var express = require("express");

// creates the express application
var app = express();

// imports the cors module
var cors = require("cors");

// logs all incoming requests to the server
app.use(function (request, response, next) {
  // displays request method and requested url
  console.log(request.method + " " + request.url);

  // passes request to next middlewar/route
  next();
});

// allows requests from the frontend
app.use(cors());

// allows the server to read incoming json data
app.use(express.json());

// imports the path module to locate image files
var path = require("path");

// loads the private mongodb connection details
require("dotenv").config({ path: "./config.env" });

// imports the mongodb client
const { MongoClient } = require("mongodb");

// combines the configuration variables into a connection string
const uri =
  process.env.MONGODB_PREFIX +
  process.env.MONGODB_USERNAME +
  ":" +
  process.env.MONGODB_PASSWORD +
  process.env.MONGODB_URL;

// creates mongodb client
const client = new MongoClient(uri);

// selects after school fun database
const db = client.db("AfterSchoolFun");

// locates folder containing the lesson images
var publicPath = path.resolve(__dirname, "staticFiles");

// serves lesson images when requested through the images url
app.use("/images", express.static(publicPath));


// handles get requests for lesson data from mongodb
app.get("/lessons", async function (request, response) {
  // selects the lessons collection
  let collection = await db.collection("Lessons");

  // retrieves all lessons from the collection
  let results = await collection.find({}).toArray();

  // sends the lesson data to the frontend
  response.send(results);
});

// handles post requests and stores customer orders in mongodb
app.post("/orders", async function (request, response) {
  // retrieves the order information from frontend
  var order = request.body;

  // selects the orders collection
  let collection = await db.collection("Orders");

  // inserts customer order into database
  let result = await collection.insertOne(order);

  // displays result of database insertion
  console.log(result);

  // sends the result back to the frontend
  response.send(result);
});

// handles unrecognised requests
app.use(function (request, response) {
  // returns a 404 error when the requested route does not exist
  response.status(404).send("Page Not Found!");
});

// starts the server on port 3000
app.listen(3000, function () {
  // confirms that the server has started successfully
  console.log("App started on port 3000");
});
