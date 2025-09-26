const express = require("express");
const app = express();
const mongoose = require("mongoose");
const Contact = require("./models/Contact");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");


const MONGO_URL = "mongodb://127.0.0.1:27017/amit";

app.get("/", (req, res) => {
  res.render("sections/hero.ejs");
});

main()
  .then((res) => {
    console.log("connect to DB");
  })
  .catch((err) => {
    console.log("Some error in DB");
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);
app.use(express.static(path.join(__dirname, "/public")));

app.use("/ads", require("./routes/ads"));

/* About route */
app.get("/about", (req, res) => {
  res.render("sections/about.ejs");
});

/*Contact-route */
app.get("/contact", (req, res) => {
  res.render("sections/contact.ejs");
});

app.post("/contact", async (req, res, next) => {
  try {
    const { name, email, phone, service, company, message } = req.body;
    await Contact.create({ name, email, phone, service, company, message });
    res.redirect("/");
  } catch (err) {
    next(err);
  }

});


// Error Handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send("Something went wrong");
});

app.listen(4000, () => {
  console.log("Server is listening port is 4000");
});
