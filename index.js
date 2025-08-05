const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const app = express();
const port = process.env.PORT || 5000;

// middleware
app.use(cors());
app.use(express.json());

const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.dtvyk1e.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

// const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.j5yqq.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    // // Connect the client to the server	(optional starting in v4.7)
    // await client.connect();
    // // Send a ping to confirm a successful connection
    // await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!"
    );

    //---------------------------------------------------------------- me started

    // database creation ar jonno for users
    const usersCollection = client.db("coursesDB").collection("users");

    // database creation ar jonno for courses
    const courseCollection = client.db("coursesDB").collection("courses");

    const enrolledCourseCollection = client
      .db("coursesDB")
      .collection("enrolledCourses");

    const progressCollection = client.db("coursesDB").collection("progress");

    const reviewsCollection = client.db("coursesDB").collection("reviews");
    const bookmarksCollection = client.db("coursesDB").collection("bookmarks");
    const announcementCollection = client
      .db("coursesDB")
      .collection("announcement");
    const notesCollection = client.db("coursesDB").collection("courseNotes");

    
    //---------------------------- users related backend api --------------------

    app.get("/users", async (req, res) => {
      const cursor = usersCollection.find();
      const result = await cursor.toArray();
      res.send(result);
    });

    app.get("/users/:email", async (req, res) => {
      const email = req.params.email;
      const query = { email };
      const result = await usersCollection.findOne(query);
      res.send(result);
    });

    app.get("/userType", async (req, res) => {
      const userEmail = req.query.email;
      const query = { email: userEmail };
      // console.log(query);
      const cursor = usersCollection.find(query);
      const result = await cursor.toArray();
      res.send(result);
    });

    app.post("/users", async (req, res) => {
      const newUser = req.body;
      console.log("Creating new user: ", newUser);

      const result = await usersCollection.insertOne(newUser);
      res.send(result);
    });

    app.delete("/users/:id", async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await usersCollection.deleteOne(query);
      res.send(result);
    });

    //---------------------------- users related backend api --------------------

    //---------------------------------------------------------------- me stopped
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);

app.get("/", (req, res) => {
  res.send("Edufy server is running...");
});

app.listen(port, () => {
  console.log(`Edufy server is running on port: ${port}`);
});
