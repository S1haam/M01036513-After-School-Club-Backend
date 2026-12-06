// imports the express module
var express = require("express");

// creates the express application
var app = express();

// handles incoming requests to the server
app.use(function (request, response) {
  // logs the requested url in the terminal
  console.log("In comes a request to: " + request.url);

  // sends a response back to the browser
  response.end("Hello, world!");
});

// starts the server on port 3000
app.listen(3000, function () {
  // confirms that the server has started successfully
  console.log("App started on port 3000");
});
