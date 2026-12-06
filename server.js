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

// locates the folder containing the lesson images
var publicPath = path.resolve(__dirname, "staticFiles");

// serves lesson images when requested through the images url
app.use("/images", express.static(publicPath));

// stores lessons
var lessons = [
  {
    id: 1,
    subject: "Mathematics",
    location: "Edmonton Green",
    price: 25,
    spaces: 5,
    image: "http://localhost:3000/images/mathematics.jpg",
  },

  {
    id: 2,
    subject: "English",
    location: "Enfield Town",
    price: 10,
    spaces: 5,
    image: "http://localhost:3000/images/english.jpg",
  },

  {
    id: 3,
    subject: "Science",
    location: "Waltham Cross",
    price: 25,
    spaces: 5,
    image: "http://localhost:3000/images/science.jpg",
  },

  {
    id: 4,
    subject: "ICT",
    location: "Hertfordshire",
    price: 25,
    spaces: 5,
    image: "http://localhost:3000/images/ict.jpg",
  },

  {
    id: 5,
    subject: "PE",
    location: "Cheshunt",
    price: 10,
    spaces: 5,
    image: "http://localhost:3000/images/pe.jpg",
  },

  {
    id: 6,
    subject: "Drama",
    location: "Edmonton Green",
    price: 10,
    spaces: 5,
    image: "http://localhost:3000/images/drama.jpg",
  },

  {
    id: 7,
    subject: "French",
    location: "Enfield Town",
    price: 10,
    spaces: 5,
    image: "http://localhost:3000/images/french.jpg",
  },

  {
    id: 8,
    subject: "British Sign Language",
    location: "Waltham Cross",
    price: 10,
    spaces: 5,
    image: "http://localhost:3000/images/bsl.jpg",
  },

  {
    id: 9,
    subject: "Art",
    location: "Hertfordshire",
    price: 10,
    spaces: 5,
    image: "http://localhost:3000/images/art.jpg",
  },

  {
    id: 10,
    subject: "Food Tech",
    location: "Cheshunt",
    price: 15,
    spaces: 5,
    image: "http://localhost:3000/images/food.jpg",
  },
];

// handles get requests for lesson data
app.get("/lessons", function (request, response) {
  // returns all lessons in json format
  response.json(lessons);
});

// handles post requests containing customer orders
app.post("/orders", function (request, response) {
  // retrieves the order information
  var order = request.body;

  // displays order info in terminal
  console.log("Order received:", order);

  // confirms that the order has been received
  response.json("Order received successfully");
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
