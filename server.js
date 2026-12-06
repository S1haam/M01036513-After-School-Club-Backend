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

// imports the mongodb client and objectid
const { MongoClient, ObjectId } = require("mongodb");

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

// handles put requests to update lesson information
app.put("/lessons/:_id", async function (request, response) {
  // selects the lessons collection
  let collection = await db.collection("Lessons");

  // identifies the lesson that needs to be updated
  const query = { _id: new ObjectId(request.params._id) };

  // specifies which lesson attributes need to be updated
  const updates = {
    $set: request.body,
  };

  // updates the selected lesson in mongodb
  let result = await collection.updateOne(query, updates);

  // displays the result of the database update
  console.log(result);

  // sends the update result back to the frontend
  response.send(result);
});

// handles get requests for the enrolment of a selected lesson
app.get("/enrolment/:lessonid", async function (request, response) {
  // retrieves the lesson id from the requested url
  const lessonId = Number(request.params.lessonid);

  // selects the orders collection
  let collection = await db.collection("Orders");

  // retrieves all customer orders from mongodb
  let orders = await collection.find({}).toArray();

  // stores the total number of purchased spaces
  let enrolment = 0;

  // checks each customer order
  for (let order of orders) {
    // checks each lesson id stored in the order
    for (let id of order.cart) {
      // increases enrolment when the lesson ids match
      if (id === lessonId) {
        enrolment++;
      }
    }
  }

  // returns the enrolment information
  response.send({
    lessonId: lessonId,
    enrolment: enrolment,
  });
});

// handles get requests for searching lessons
app.get("/search/:searchTerm", async function (request, response) {
  // gets the search term and converts to lowercase
  let searchTerm = request.params.searchTerm.toLowerCase();

  // selects lessons collection
  let collection = await db.collection("Lessons");

  // gets all lessons from mongodb
  let lessons = await collection.find({}).toArray();

  // stores lessons that match the search term
  let searchResults = [];

  // checks each lesson for matching information
  for (let lesson of lessons) {
    if (
      lesson.subject.toLowerCase().includes(searchTerm) ||
      lesson.location.toLowerCase().includes(searchTerm) ||
      String(lesson.price).includes(searchTerm) ||
      String(lesson.spaces).includes(searchTerm)
    ) {
      // adds matching lessons to the search results
      searchResults.push(lesson);
    }
  }

  // sends matching lessons to the frontend
  response.send(searchResults);
});

// handles unrecognised requests
app.use(function (request, response) {
  // returns a 404 error when the requested route does not exist
  response.status(404).send("Page Not Found!");
});

// uses the port assigned by render or defaults to 3000 locally
const port = process.env.PORT || 3000;

// starts backend server on selected port
app.listen(port, function () {
  console.log("App started on port " + port);
});
