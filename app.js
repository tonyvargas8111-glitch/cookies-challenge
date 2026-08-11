const  express =require(`express`);
const app =express();
const cookieParser = require("cookie-parser"); 
const port= 8081;

app.use(cookieParser());
app.listen(port, () => console.log(`Express server listening on port ${port}.`))

app.get("/login", (req, res) => {
    const {name} = req.query;

    if(!name) {
        return res.status(403).send("What is your name?!");
    }
    res.cookie("name", name);
    res.send(`Welcome ${name}!`);
});

app.get("/hello", (req, res) => {
    const {name} = req.cookies;

    if (name) {
        return res.send(`Welcome ${name}!`);
    }
    res.send("hello!!");
});


