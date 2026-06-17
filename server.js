const express = require("express");
const db = require("./db");

const app = express();
app.use(express.json());
app.use(express.static("public"));

app.get("/", (req, res) => {
    res.send("Server Running Successfully");
});
app.post("/add-contact", (req, res) => {

    const { name, phone } = req.body;

    const query =
        "INSERT INTO contacts(name, phone) VALUES(?, ?)";

    db.query(query, [name, phone], (err, result) => {

        if(err) {
            console.log(err);
            res.send("Error Adding Contact");
        } else {
            res.send("Contact Added Successfully");
        }
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
});
app.get("/contacts", (req, res) => {

    const query =
        "SELECT * FROM contacts";

    db.query(query, (err, result) => {

        if(err) {
            console.log(err);
            res.send("Error Fetching Contacts");
        } else {
            res.json(result);
        }
    });
});
app.delete("/delete-contact/:id", (req, res) => {

    const id = req.params.id;

    const query =
        "DELETE FROM contacts WHERE id = ?";

    db.query(query, [id], (err, result) => {

        if(err) {
            console.log(err);
            res.send("Error Deleting Contact");
        } else {
            res.send("Contact Deleted Successfully");
        }
    });
});
app.put("/update-contact/:id", (req, res) => {

    const id = req.params.id;

    const { name, phone } = req.body;

    const query =
        "UPDATE contacts SET name = ?, phone = ? WHERE id = ?";

    db.query(query, [name, phone, id], (err, result) => {

        if(err) {
            console.log(err);
            res.send("Error Updating Contact");
        } else {
            res.send("Contact Updated Successfully");
        }
    });
});