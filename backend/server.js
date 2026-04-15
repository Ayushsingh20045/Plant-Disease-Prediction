const express = require("express");
const cors = require("cors");

const predictRoute = require("./routes/predictRoute");

const app = express();

app.use(cors({
  origin: "http://localhost:5173"
}));

app.use(express.json());

app.use("/api", predictRoute);

app.get("/", (req,res)=>{
  res.send("working...");
});

app.listen(5000, () => {
  console.log("server running on port 5000");
});