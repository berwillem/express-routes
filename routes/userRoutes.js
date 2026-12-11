const router = require("express").Router();
router.get("/", (req, res) => {
  res.send("list of users");
});
router.post("/", (req, res) => {
  res.send("user added");
});
router.put("/", (req, res) => {
  res.send("user updated");
});
router.delete("/", (req, res) => {
  res.send("user deleted");
});
module.exports = router;
