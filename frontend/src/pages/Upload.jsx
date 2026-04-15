// // import React, { useState } from "react";
// // import ResultCard from "../components/ResultCard";
// // import axios from "axios";

// // const Upload = () => {

// //   const [image, setImage] = useState(null);
// //   const [preview, setPreview] = useState(null);
// //   const [result, setResult] = useState(null);
// //   const [loading, setLoading] = useState(false);

// //   const handleImageChange = (e) => {

// //     const file = e.target.files[0];

// //     setImage(file);

// //     setPreview(URL.createObjectURL(file));

// //   };

// //   const handleUpload = async () => {

// //     if(!image){
// //       alert("please upload image");
// //       return;
// //     }

// //     try{

// //       setLoading(true);

// //       const formData = new FormData();

// //       formData.append("image", image);

// //       const res = await axios.post(
// //         "http://localhost:5000/api/predict",
// //         formData
// //       );

// //       setResult(res.data);

// //     }
// //     catch(error){

// //       console.log(error);

// //       alert("prediction failed");

// //     }
// //     finally{

// //       setLoading(false);

// //     }

// //   };

// //   return (

// //     <div className="max-w-5xl mx-auto py-16 px-4">

// //       <h1 className="text-3xl font-bold text-center mb-10">
// //         Upload Plant Leaf Image
// //       </h1>

// //       <div className="bg-white shadow-md rounded-xl p-6 text-center">

// //         <input
// //           type="file"
// //           onChange={handleImageChange}
// //           className="mb-4"
// //         />

// //         <br />

// //         <button
// //           onClick={handleUpload}
// //           className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg"
// //         >

// //           {loading ? "Predicting..." : "Predict Disease"}

// //         </button>

// //       </div>

// //       {result && (

// //         <ResultCard
// //           image={preview}
// //           disease={result.disease}
// //           confidence={result.confidence}
// //         />

// //       )}

// //     </div>

// //   );

// // };

// // export default Upload;

// import React, { useState } from "react";
// import ResultCard from "../components/ResultCard";
// import axios from "axios";

// const Upload = () => {

//   const [image, setImage] = useState(null);
//   const [preview, setPreview] = useState(null);
//   const [result, setResult] = useState(null);
//   const [loading, setLoading] = useState(false);


//   const handleImageChange = (e) => {

//     const file = e.target.files[0];

//     setImage(file);

//     setPreview(URL.createObjectURL(file));

//   };


//   const handleUpload = async () => {

//     if(!image){
//       alert("please upload image");
//       return;
//     }

//     try{

//       setLoading(true);

//       const formData = new FormData();

//       formData.append("image", image);

//       const res = await axios.post(
//         "http://localhost:5000/api/predict",
//         formData
//       );

//       setResult(res.data);

//     }
//     catch(error){

//       console.log(error);

//       alert("prediction failed");

//     }
//     finally{

//       setLoading(false);

//     }

//   };


//   return (

//     <section className="min-h-screen bg-gray-50">

//       <div className="max-w-6xl mx-auto px-6 py-16">


//         {/* heading */}

//         <div className="max-w-2xl mb-10">

//           <h1 className="text-4xl font-bold text-gray-900">

//             Upload Plant Image

//           </h1>


//           <p className="mt-3 text-gray-600">

//             Upload a clear image of the plant leaf to detect diseases using AI.
//             Our model analyzes patterns, spots, and textures to identify possible infections.

//           </p>

//         </div>



//         {/* upload card */}

//         <div className="bg-white border rounded-2xl shadow-sm p-8">

//           <div className="flex flex-col items-center gap-6">


//             {/* upload box */}

//             <label className="w-full cursor-pointer">

//               <div className="border-2 border-dashed rounded-xl p-10 text-center bg-gray-50 hover:bg-gray-100 transition">

//                 {

//                   preview ?

//                   <img
//                     src={preview}
//                     alt="preview"
//                     className="mx-auto h-48 object-contain"
//                   />

//                   :

//                   <div>

//                     <p className="text-gray-700 font-medium">

//                       Drag & drop image here

//                     </p>

//                     <p className="text-gray-400 text-sm mt-1">

//                       or click to browse file

//                     </p>

//                   </div>

//                 }

//               </div>


//               <input
//                 type="file"
//                 onChange={handleImageChange}
//                 className="hidden"
//               />

//             </label>



//             {/* button */}

//             <button
//               onClick={handleUpload}
//               className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-xl shadow-md hover:shadow-lg transition font-medium"
//             >

//               {

//                 loading ?

//                 "Analyzing Image..."

//                 :

//                 "Predict Disease"

//               }

//             </button>


//             {

//               loading &&

//               <p className="text-sm text-gray-500">

//                 AI model is processing the image...

//               </p>

//             }

//           </div>

//         </div>



//         {/* result */}

//         {

//           result && (

//             <div className="mt-12">

//               <ResultCard
//                 image={preview}
//                 disease={result.disease}
//                 confidence={result.confidence}
//               />

//             </div>

//           )

//         }


//       </div>

//     </section>

//   );

// };

// export default Upload;


import React, { useState } from "react";
import ResultCard from "../components/ResultCard";
import axios from "axios";
import { useParams } from "react-router-dom";

const Upload = () => {

  const { plant } = useParams();   // get plant name from URL

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleImageChange = (e) => {

    const file = e.target.files[0];

    setImage(file);

    setPreview(URL.createObjectURL(file));

  };

  const handleUpload = async () => {

    if(!image){
      alert("please upload image");
      return;
    }

    try{

      setLoading(true);

      const formData = new FormData();

      formData.append("image", image);

      const res = await axios.post(

        `http://localhost:5000/api/predict/${plant.toLocaleLowerCase()}`,

        formData
       
      );

      setResult(res.data);
       console.log(formData)

    }
    catch(error){

      console.log(error);

      alert("prediction failed");

    }
    finally{

      setLoading(false);

    }

  };

  return (

    <section className="min-h-screen bg-gray-50">

      <div className="max-w-6xl mx-auto px-6 py-16">

        <div className="max-w-2xl mb-10">

          <h1 className="text-4xl font-bold text-gray-900">
            Upload {plant} Leaf Image
          </h1>

          <p className="mt-3 text-gray-600">
            Upload a clear image of the plant leaf to detect diseases using AI.
          </p>

        </div>

        <div className="bg-white border rounded-2xl shadow-sm p-8">

          <div className="flex flex-col items-center gap-6">

            <label className="w-full cursor-pointer">

              <div className="border-2 border-dashed rounded-xl p-10 text-center bg-gray-50 hover:bg-gray-100 transition">

                {

                  preview ?

                  <img
                    src={preview}
                    alt="preview"
                    className="mx-auto h-48 object-contain"
                  />

                  :

                  <div>

                    <p className="text-gray-700 font-medium">
                      Drag & drop image here
                    </p>

                    <p className="text-gray-400 text-sm mt-1">
                      or click to browse file
                    </p>

                  </div>

                }

              </div>

              <input
                type="file"
                onChange={handleImageChange}
                className="hidden"
              />

            </label>

            <button
              onClick={handleUpload}
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-xl shadow-md"
            >

              {

                loading ?

                "Analyzing Image..."

                :

                "Predict Disease"

              }

            </button>

          </div>

        </div>

        {

          result && (

            <div className="mt-12">

              <ResultCard
                image={preview}
                disease={result.disease}
                confidence={result.confidence}
              />

            </div>

          )

        }

      </div>

    </section>

  );

};

export default Upload;