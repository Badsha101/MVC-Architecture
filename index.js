const express = require("express");
const app = express();
const PORT = 3000;
const userRouter = require("./routes/usersRouter");
const productRouter = require("./routes/productRout");

app.use(express.urlencoded({extended: true}));
app.use(userRouter);
app.use(productRouter);


app.listen(PORT, () =>{
    console.log(`server is running at http://localhost:${PORT}`)
})