const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");
const controller = require("../controllers/recordController");

router.post("/", auth, authorize("admin"), controller.createRecord);
router.get("/", auth, controller.getRecords);
router.put("/:id", auth, authorize("admin"), controller.updateRecord);
router.delete("/:id", auth, authorize("admin"), controller.deleteRecord);

module.exports = router;