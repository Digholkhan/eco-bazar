const express = require("express")
const { categoryCreateController, categoryGetController, categoryUpdateController, categoryDeleteController } = require("../controler/categoryController")
const router = express.Router()

// http://localhost:8000/category/add

router.post("/add", categoryCreateController); // http://localhost:8000/category/add
router.get("/", categoryGetController);        // http://localhost:8000/category
router.put("/:id", categoryUpdateController);  // http://localhost:8000/category/id
router.delete("/:id", categoryDeleteController);// http://localhost:8000/category/id

module.exports = router;