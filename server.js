const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require("./config/db");
const contactRoutes = require("./routes/contactRoute");
dotenv.config();

const app = express();
connectDB();

app.use(cors());
app.use(express.json());
app.use("/api/contact", contactRoutes)

app.get('/',(req,res)=>{
    res.send('portfolio backend running');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`http://localhost:${PORT}`);
});