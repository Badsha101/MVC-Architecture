const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 3000;
const userRouter = require("./routes/usersRouter");
const productRouter = require("./routes/productRout");

app.use(express.urlencoded({extended: true}));
app.use(userRouter);
app.use(productRouter);
app.use(cors);


app.listen(PORT, () =>{
    console.log(`server is running at http://localhost:${PORT}`)
})