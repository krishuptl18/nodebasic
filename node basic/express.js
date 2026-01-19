const express = require("express");
const app = express();
const port = 3000;
const mongoose = require("mongoose");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

mongoose.connect("mongodb://localhost:27017/nodebasic")
    .then(() => console.log("MongoDb connected"))
    .catch((err) => console.log(err))

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: {
        type: Number,
    },
    email: {
        type: String,
        required: true
    }
}, { timestamps: true })

const User = mongoose.model("User", userSchema);

//create a user
app.post("/userCreate", async (req, res) => {
    const { name, age, email } = req.body;
    try {
        const user = await User.create({ name, age, email }, { new: true });
        if (user) {
            res.status(201).json({
                message: "user created successfully",
                user
            })
        }
    } catch (error) {
        res.status(500).send(error)
    }
});

// getting an user
app.get("/getUsers", async (req, res) => {
    const user = await User.find();
    res.status(200).json({
        message: "user get successfully",
        user
    })
})

// single user 
app.get("/singleUser/:id", async (req, res) => {
    const { id } = req.params;
    try {
        const user = await User.findById(id);
        if (user) {
            res.status(200).json({
                message: "user get successfully",
                user
            })
        }
    } catch (error) {
        res.status(500).send(error)
    }
});

//update user 
app.put("/updateUser/:id", async (req, res) => {
    const { id } = req.params;
    const { name, age, email } = req.body;
    try {
        const user = await User.findByIdAndUpdate(id, { name, age, email });
        if (user) {
            res.status(200).json({
                message: "user update successfully",
                user
            })
        }
    } catch (error) {
        res.status(500).send(error)
        
    }
});

//delete 
app.delete("/deleteUser/:id", async (req, res) => {
    const { id } = req.params;
    try {
        const user = await User.findByIdAndDelete(id);
        if (user) {
            res.status(200).json({
                message: "user delete successfully",
                user
            })
        }
    } catch (error) {
        res.status(500).send(error)
    }
});

app.get("/", (req, res) => res.send("hello world"));
app.listen(port, () => console.log(`example app listening on port ${port}!`));