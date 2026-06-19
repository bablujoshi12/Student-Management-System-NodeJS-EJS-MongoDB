const express = require("express");
const Student = require("./models/student");
const app = express();
const mongoose = require("mongoose");
const methodOverride = require("method-override");
const PORT = 3000;

const path = require("path");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(methodOverride("_method"));

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

main()
  .then(() => {
    console.log("connection succesfull");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/college");
}

app.get("/", (req, res) => {
  res.send("root path run");
});

app.get("/students", async (req, res) => {
  let students = await Student.find();
  res.render("index.ejs", { students });
});

app.get("/students/new", (req, res) => {
  res.render("new.ejs");
});

app.post("/students", (req, res) => {
  let { name, rollNo, branch, semester, email, phone, gender, address } =
    req.body;
  console.log(req.body);

  let newStudent = new Student({
    name: name,
    rollNo: rollNo,
    branch: branch,
    semester: semester,
    email: email,
    phone: phone,
    gender: gender,
    address: address,
  });

  newStudent
    .save()
    .then((res) => {
      console.log(res);
    })
    .catch((err) => {
      console.log(err);
    });
  res.redirect("/students");
});

app.get("/students/:id/edit", async (req, res) => {
  let { id } = req.params;
  let student = await Student.findById(id);
  res.render("edit.ejs", { student });
});

app.put("/students/:id", async (req, res) => {
  let { id } = req.params;
  let { name, rollNo, branch, semester, email, phone, gender, address } =
    req.body;
  let student = await Student.findByIdAndUpdate(
    id,
    {
      name: name,
      rollNo: rollNo,
      branch: branch,
      semester: semester,
      email: email,
      phone: phone,
      gender: gender,
      address: address,
    },
    { runValidators: true, returnDocument: "after" },
  );

  res.redirect("/students");
});

app.delete("/students/:id", async (req, res) => {
  let { id } = req.params;
  await Student.findByIdAndDelete(id);
  res.redirect("/students");
});

app.listen(PORT, () => {
  console.log(`app listening in port:${PORT}`);
});
