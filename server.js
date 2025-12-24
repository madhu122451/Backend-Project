process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
const express = require("express");
const app = express();

app.use(express.json());

// Routes
const studentRoutes = require("./routes/studentroutes");
app.use("/students", studentRoutes); 

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
