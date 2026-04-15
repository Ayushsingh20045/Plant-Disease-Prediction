// const express = require("express");
// const multer = require("multer");

// const { predictDisease } = require("../controllers/predictController");

// const router = express.Router();

// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, "uploads/");
//   },
//   filename: function (req, file, cb) {
//     cb(null, Date.now() + file.originalname);
//   },
// });

// const upload = multer({ storage: storage });

// router.post("/predict/:plant", upload.single("image"), predictDisease);

// module.exports = router;

const express = require("express");
const multer = require("multer");

const { predictDisease } =
require("../controllers/predictController");

const router = express.Router();

const storage = multer.diskStorage({

  destination: function (req, file, cb) {

    cb(null, "uploads/");

  },

  filename: function (req, file, cb) {

    cb(null, Date.now() + file.originalname);

  },

});

const upload = multer({ storage });

router.post(

  "/predict/:plant",

  upload.single("image"),

  predictDisease

);

module.exports = router;