const express = require("express");
const app = express();
const { dbConnection } = require("./database");

app.use(express.json());

app.get("/", async (req, res) => {
  try {
    const db = await dbConnection();
    const collection = db.collection("users");
    const users = await collection.find().toArray();
    res.json(users);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Internsl sever error" });
  }
});

//post
app.post("/users", async (req, res) => {
  console.log(req.body);
  const db = await dbConnection();
  const collection = db.collection("users");
  let result = collection.insertOne(req.body);
  res.json("updated");
});

//update
app.put("/users/:name", async (req, res) => {
    console.log(req.params)

  console.log(req.body);
  const db = await dbConnection();
  const collection = db.collection("users");
  let singleData = collection.updateOne(
    { name: req.params.name },
      { $set: req.body }  
  );
  res.json(" put updated");
});


//delete
app.delete('/users/:name', async (req, res) => {
    const db = await dbConnection();
    const collection = db.collection("users");
    const userName = req.params.name
    collection.deleteOne({ name: userName })
    res.send('deleted')
    
})

app.listen(3000);
