// const axios = require("axios");
// const FormData = require("form-data");
// const fs = require("fs");

// exports.predictDisease = async (req, res) => {

//   try {

//     const formData = new FormData();

//     formData.append(
//       "image",
//       fs.createReadStream(req.file.path)
//     );

//     // python ML api
//     const response = await axios.post(
//       "http://127.0.0.1:8000/predict",
//       formData,
//       {
//         headers: formData.getHeaders(),
//       }
//     );

//     res.json(response.data);

//   } catch (error) {

//     console.log(error);

//     res.status(500).json({
//       message: "prediction failed",
//     });

//   }

// };

const axios = require("axios");
const FormData = require("form-data");
const fs = require("fs");

exports.predictDisease = async (req, res) => {

  try {

    const plant = req.params.plant;

    let endpoint = "";

    if (plant === "potato") endpoint = "predictPotato";
    else if (plant === "pepper") endpoint = "predictPepper";
    else if (plant === "maize") endpoint = "predictMaize";
    else if (plant === "rice") endpoint = "predictRice";

    const formData = new FormData();

    formData.append(
      "file",   // important
      fs.createReadStream(req.file.path)
    );

    const response = await axios.post(

      `http://127.0.0.1:8000/${endpoint}`,

      formData,

      {
        headers: formData.getHeaders(),
      }

    );

    res.json({

      disease: response.data.class,

      confidence:
        (response.data.confidence * 100).toFixed(2) + "%"

    });

  }
  catch (error) {

    console.log(error.message);

    res.status(500).json({

      message: "Prediction failed"

    });

  }

};