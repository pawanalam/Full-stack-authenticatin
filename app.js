const express = require("express");
const path = require("path");
const mongodb = require("./data/mongo");
const { log } = require("console");

const app = express();

// these two lines are very important in backend development. They help Express read data sent
//  from your frontend to your backend.
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Serve static files from the public folder
app.use("/static", express.static("static"));
app.use("/Javascript", express.static("Javascript"));


// Serve the HTML page
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "./public/sign.html"));

})

// Signup page input data-----------------------------------------------------------------------
app.post("/mongodb", async (req, res) => {

    const data = mongodb(req.body);

    const email = req.body.email;
    const password = req.body.password;

    // this for all input signUp feild require  
    // !=not
    if (!email || !password) {
        return res.status(409).json({
            message: "All fields are required"
        });
    }

    //this for duplicate same email id condition.

    const checkemail = await mongodb.findOne({ email: email });

    //use null beacuse email is not match in findOne() then null value execute.
    if (checkemail != null) {

        return res.status(409).json({
            message: "This email already exists!"
        });

    } else {

        await data.save().then(() => { console.log("data save "); }).catch(() => {
            console.log("data not save ");

        })

        return res.status(201).json({
            message: "Data saved successfully",
            redirect: "/login"
        });
    }


});


// home page ------------------------------------------------------------------------
// You cannot use both res.sendFile() and res.json() for the same request.
//  Express can send only one response. so i have use two get .

app.get("/home", (req, res) => {
    res.sendFile(path.join(__dirname, "./public/mongo.html"));
})

app.get("/mongo", async (req, res) => {

    try {
        const data = await mongodb.find({});

        res.status(200).json(data);


    } catch (error) {

        res.status(500).json({
            message: "Error fetching data"

        });

    }

})

app.get("/login", (req, res) => {
    res.sendFile(path.join(__dirname, "./public/login.html"));

})

// login page input data--------------------------------------------------------------------
app.post("/login", async (req, res) => {

    const email = req.body.email;
    const password = req.body.password;

    const checkemail = await mongodb.findOne({ email: email });

    if (checkemail.password === password) {
        return res.status(201).json({
            message: "Successfully login",
            redirect: "/home"
        });
    } else {
        return res.status(409).json({
            message: "Wrong password or email"
        });
    }

})

// delete data by button---------------------------------------------------------- 
// const { ObjectId } = require("mongodb");

app.delete("/delete/:id", async (req, res) => {

    try {

        const id = req.params.id;

        const result = await mongodb.deleteOne({ _id: id });

        res.status(200).json({
            message: "User deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: "Error deleting user"
        });

    }

});

// Edit data --------------------------------------------------------------------------


app.put("/update/:id", async (req, res) => {

    try {

        const id = req.params.id;

        const email = req.body.email;
        const password = req.body.password;

        const result = await mongodb.updateOne(
            { _id:id },
            {
                $set: {
                    email: email,
                    password: password
                }
            }
        );

        res.json({
            message: "Data updated successfully"
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Something went wrong"
        });

    }

});



app.listen(5000, () => {
    console.log("connect to the port 5000");
})