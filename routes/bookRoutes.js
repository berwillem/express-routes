const router = require("express").Router();
router.get("/", (req, res) => {
  res.json({
    message: "Welcome to the Book API",
  });
});
router.post("/", (req, res) => {
  res.send("book added");
});
router.put("/", (req, res) => {
  res.send("book updated");
});
router.delete("/", (req, res) => {
  res.send("book deleted");
});
module.exports = router;
