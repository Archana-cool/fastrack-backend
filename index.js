const express = require('express')
const app=express()
const port = 5500
const cors=require('cors')

app.use(cors());
app.use(express.json());
app.get("/",(req,res)=>
{
    res.send('Hello World')
})

const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const uri = "mongodb+srv://fastrackbackend:frontend123@cluster0.36bxm4h.mongodb.net/?appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();
    // Send a ping to confirm a successful connection
    const site=client.db('fastrackdb').collection('archana')
    app.post("/wat",async(req,res)=>{
      const data=req.body;
      const result=await site.insertOne(data);
      res.send(result);
    })
    app.get("/watch",async(req,res)=>{
      const  watch=site.find();
      const result=await watch.toArray();
      res.send(result);
    })
    app.get("/watchpage/:id",async(req,res)=>{
      const id=req.params.id;
      const filter={_id:new ObjectId(id)};
      const result=await site.findOne(filter);
      res.send(result);
    })
    app.patch("/allproducts/:id",async(req,res)=>{
      const id=req.params.id;
      const updateFooddata=req.body;
      const filter={_id:new ObjectId(id)};
      const updateDoc={
        $set:{
          ...updateFooddata
        },
      }
      const options={upsert:true};
      const result=await site.updateOne(filter,updateDoc,options);
      res.send(result);
    })
    app.delete('/watchshop/:id',async(req,res)=>{
      const id=req.params.id;
      const filter={_id:new ObjectId(id)};
      const result=await site.deleteOne(filter);
      res.status(200).json({success:true,message:"data deleted successfully",result});
    })
  

    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);


app.listen(port,()=>
{
    console.log(`Example app listening on port ${port}`)
})