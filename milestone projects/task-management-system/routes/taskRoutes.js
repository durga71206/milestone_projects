const express = require("express");
const router = express.Router();

const controller = require("../controllers/taskController");

router.post("/", controller.createTask);
router.get("/", controller.getTasks);
router.get("/stats", controller.getStats);
router.get("/:id", controller.getTask);
router.patch("/:id", controller.updateTask);
router.delete("/:id", controller.deleteTask);

module.exports = router;