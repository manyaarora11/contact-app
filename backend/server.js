const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(express.json());
app.use(cors());

// DB connect
mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("DB Connected"))
.catch(err=>console.log(err));

// Schema
const ContactSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String
});

const Contact = mongoose.model("Contact", ContactSchema);

// ROUTES

// Add
app.post("/add", async (req,res)=>{
  const contact = new Contact(req.body);
  await contact.save();
  res.send(contact);
});

// Get all
app.get("/contacts", async (req,res)=>{
  const data = await Contact.find();
  res.send(data);
});

// Delete
app.delete("/delete/:id", async (req,res)=>{
  await Contact.findByIdAndDelete(req.params.id);
  res.send("Deleted");
});

// Update (IMPORTANT BOOSTER)
app.put("/update/:id", async (req,res)=>{
  await Contact.findByIdAndUpdate(req.params.id, req.body);
  res.send("Updated");
});

app.listen(process.env.PORT, ()=>console.log("Server running"));