// loads the connection details from the configuration file
require("dotenv").config({ path: "./config.env" });

// imports the mongodb client
const { MongoClient } = require("mongodb");

// combines the connection details into one connection string
const uri =
  process.env.MONGODB_PREFIX +
  process.env.MONGODB_USERNAME +
  ":" +
  process.env.MONGODB_PASSWORD +
  process.env.MONGODB_URL;

// creates a mongodb client
const client = new MongoClient(uri);

// tests the connection to mongodb
async function connectToMongoDB() {
  try {
    await client.connect();
    console.log("You successfully connected to MongoDB!");
    return client;
  } catch (err) {
    console.dir(err);
  }
}

// calls the function to test the connection
connectToMongoDB();
