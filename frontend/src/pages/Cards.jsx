// import React from 'react'
// import PlantCard from '../components/PlantCard';
// const cards = () => {
//      const plants = [
//     {
//       title: "Potato",
//       plant: "potato",
//       image:
//         "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTX3Ewqz01YqZ6t14cqtbhd-Sv7mp_JeA9mGQ&s"
//     },
//     {
//       title: "Bell Pepper",
//       plant: "pepper",
//       image:
//         "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzS54oSj68uRK3ZSWsiSNJp30HSpIWW6aDNg&s"
//     },
//     {
//       title: "Rice",
//       plant: "Rice",
//       image:
//         "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS72bjQEeL9AWqpVkesU4pPAit0Qtkkj1hu3vD2jip0wQ5Qza9SG3TQwbQ&s"
//     }
//   ];
//   return (
//     <div>
//        <div className="max-w-6xl mx-auto py-16 px-4 grid md:grid-cols-3 gap-6">

//         {plants.map((item) => (
//           <PlantCard
//             key={item.title}
//             title={item.title}
//             image={item.image}
//             plant={item.plant}
//           />
//         ))}

//       </div>
//     </div>
//   )
// }

// export default cards

import React from 'react'
import PlantCard from '../components/PlantCard'

const Cards = () => {

  const plants = [
    {
      title: "Potato",
      plant: "potato",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTX3Ewqz01YqZ6t14cqtbhd-Sv7mp_JeA9mGQ&s"
    },
    {
      title: "Bell Pepper",
      plant: "pepper",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzS54oSj68uRK3ZSWsiSNJp30HSpIWW6aDNg&s"
    },
    {
      title: "Rice",
      plant: "Rice",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS72bjQEeL9AWqpVkesU4pPAit0Qtkkj1hu3vD2jip0wQ5Qza9SG3TQwbQ&s"
    }
  ]

  return (

    <section className="min-h-screen bg-gray-50">

      <div className="max-w-7xl mx-auto px-6 py-16">


        {/* heading */}

        <div className="max-w-2xl mb-12">

          <h1 className="text-4xl font-bold text-gray-900">

            Choose Plant Type

          </h1>


          <p className="mt-3 text-gray-600 leading-relaxed">

            Select the crop you want to analyze. Our AI model can detect
            common diseases in Potato, Bell Pepper, and Rice plants
            using image-based deep learning techniques.

          </p>

        </div>



        {/* cards */}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {plants.map((item) => (

            <PlantCard
              key={item.title}
              title={item.title}
              image={item.image}
              plant={item.plant}
            />

          ))}

        </div>


      </div>

    </section>

  )

}

export default Cards