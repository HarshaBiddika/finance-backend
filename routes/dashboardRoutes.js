const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const controller = require("../controllers/dashboardController");

router.get("/summary", auth, controller.getSummary);

module.exports = router;