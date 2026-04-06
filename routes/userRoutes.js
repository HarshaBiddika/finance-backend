const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");
const User = require("../models/User");

// Get all users (Admin only)
router.get("/", auth, authorize("admin"), async (req, res) => {
  const users = await User.find();
  res.json(users);
});

// Update user
router.put("/:id", auth, authorize("admin"), async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(user);
});

// Delete user
router.delete("/:id", auth, authorize("admin"), async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "User deleted" });
});

module.exports = router;