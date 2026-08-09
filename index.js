// Dns server set
const dns = require("dns");
dns.setServers([

    '1.1.1.1',

    '8.8.8.8'

]);
const express = require("express");
const app = express();
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config(); // add to dot env config
const port = process.env.PORT || 5000;
// html part
const path = require("path");
const os = require("os");
let requestCount = 0;
let mongoStatus = "Disconnected";

// middleware
app.use(cors());
app.use(express.json());


// mongo db connect code


const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.1xygwuv.mongodb.net/?appName=Cluster0`;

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
    // connect database & collection
    const mySelfSearvices = client.db("mySelf").collection("service");
    // resharce collection
    const resharceCollection = client.db("mySelf").collection("resharce");
    const projectCollection = client.db("mySelf").collection("project");
    const experianceCollection = client.db("mySelf").collection("experiance");
    const testimonialCollection = client.db("mySelf").collection("testimonials");


    // Services Get data & show display
    app.get("/services", async (req, res) => {
      const result = await mySelfSearvices.find().toArray();
      res.send(result);
    });
    // recharce Get data & show display
    app.get("/resharce", async (req, res) => {
      const result = await resharceCollection.find().toArray();
      res.send(result);
    });
    // project Get data & show display
    app.get("/project", async(req, res) => {
      const result = await projectCollection.find().toArray();
      res.send(result);
    })

    // experiance Get data & show display
    app.get("/experiance", async(req, res) => {
      const result = await experianceCollection.find().toArray();
      res.send(result);
    });

    // testimonial Get data & show display
    app.get("/testimonials", async(req, res) => {
      const result = await testimonialCollection.find().toArray();
      res.send(result);
    });

    // testemonial post data
    app.post("/testimonials", async(req, res) => {
      const testimonialItems = req.body; 
      const result = await testimonialCollection.insertOne(testimonialItems);
      res.send(result);
    });
      
    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);


// running show message localhost html
app.use(express.static(path.join(__dirname, "public")));
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/index.html");
});

mongoose.connect(process.env.MONGODB_URI)
.then(() => {

    console.log("MongoDB Connected");

    mongoStatus = "Connected";

})
.catch((err)=>{

    console.log(err);

    mongoStatus = "Disconnected";

});

app.get("/api/system",(req,res)=>{


const totalMemory = os.totalmem();

const freeMemory = os.freemem();

const usedMemory = totalMemory-freeMemory;


res.json({

    server:"Running",

    ram:(usedMemory/1024/1024).toFixed(2),

    cpu:os.loadavg()[0].toFixed(2),

    uptime:process.uptime(),

    environment:
    process.env.NODE_ENV || "Development",

    port:port,


    mongodb:mongoStatus,


    requests:requestCount


});

});

app.use((req, res, next) => {

    requestCount++;

    next();

});


app.listen(port, () => {
  console.log(`Myself Server is ready ${port}`);
});
