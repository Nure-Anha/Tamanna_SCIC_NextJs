// export default function Home() {
//   return (
//     <main className="font-sans">

//       {/* 1️⃣ Hero Section */}
//       <section
//         className="text-white py-40 text-center"
//         style={{ backgroundColor: "#005461" }}
//       >
//         <h1 className="text-5xl font-bold mb-4">
//           Welcome to MyApp
//         </h1>
//         <p className="text-lg max-w-2xl mx-auto opacity-90">
//           A modern Next.js application for authentication and item management
//         </p>
//       </section>

//       {/* 2️⃣ About Section */}
//       <section className="py-30 px-8 max-w-8xl mx-auto bg-white">
//         <h2 className="text-3xl font-semibold mb-10 text-center" style={{ color: "#005461" }}>
//           About Us
//         </h2>
//         <p className="text-gray-600 text-center">
//           MyApp is a demo project built using Next.js 15/16 and Express.js.
//           It demonstrates public routing, mock authentication, and dynamic
//           data fetching from an API.
//         </p>
//       </section>

//       {/* 3️⃣ Features Section */}
//       <section
//         className="py-30 px-8"
//         style={{ backgroundColor: "#0C7779" }}
//       >
//         <h2 className="text-3xl font-semibold text-white text-center mb-10">
//           Features
//         </h2>

//         <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto">
//           {[
//             "Landing Page",
//             "Mock Login",
//             "Item Listing",
//             "Item Details",
//           ].map((feature) => (
//             <div
//               key={feature}
//               className="bg-white p-6 rounded-xl shadow-md text-center"
//             >
//               <h3
//                 className="font-semibold text-lg"
//                 style={{ color: "#005461" }}
//               >
//                 {feature}
//               </h3>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* 4️⃣ Services Section */}
//       <section className="py-30 px-8 max-w-8xl mx-auto bg-white">
//         <h2 className="text-3xl font-semibold mb-10 text-center" style={{ color: "#005461" }}>
//           Our Services
//         </h2>
//         <p className="text-gray-600 text-center">
//           We provide a simple and scalable structure to build applications
//           using modern web technologies such as Next.js, Express.js,
//           and Tailwind CSS.
//         </p>
//       </section>

//       {/* 5️⃣ How It Works */}
//       <section
//         className="py-30 px-8"
//         style={{ backgroundColor: "#249E94" }}
//       >
//         <h2 className="text-3xl font-semibold text-white text-center mb-10">
//           How It Works
//         </h2>

//         <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto">
//           {[
//             "Visit Landing Page",
//             "Login with Credentials",
//             "Browse Items",
//             "View Item Details",
//           ].map((step, index) => (
//             <div
//               key={index}
//               className="bg-white p-6 rounded-xl shadow-md text-center"
//             >
//               <span
//                 className="text-3xl font-bold block mb-2"
//                 style={{ color: "#249E94" }}
//               >
//                 {index + 1}
//               </span>
//               <p className="text-gray-700">{step}</p>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* 6️⃣ Testimonials */}
//       <section className="py-30 px-20 max-w-8xl mx-auto bg-white">
//         <h2 className="text-3xl font-semibold mb-10 text-center" style={{ color: "#005461" }}>
//           Testimonials
//         </h2>

//         <div className="grid md:grid-cols-2 gap-6">
//           <div className="border-l-4 pl-4" style={{ borderColor: "#3BC1A8" }}>
//             <p className="text-gray-600">
//               “This project structure is clean, easy to understand,
//               and perfect for beginners.”
//             </p>
//           </div>

//           <div className="border-l-4 pl-4" style={{ borderColor: "#3BC1A8" }}>
//             <p className="text-gray-600">
//               “A great example of how Next.js App Router works with APIs.”
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* 7️⃣ Contact Section */}
//       <section
//         className="py-30 px-8 text-white text-center"
//         style={{ backgroundColor: "#005461" }}
//       >
//         <h2 className="text-3xl font-semibold mb-10">
//           Contact Us
//         </h2>
//         <p>Email: support@gmail.com</p>
//         <p>Phone: +880 1234 567890</p>
//       </section>

//     </main>
//   );
// }
export default function Home() {
  return (
    <main className="font-sans">

      {/* 1️⃣ Hero Section */}
      <section
        className="text-white py-40 text-center"
        style={{ backgroundColor: "#005461" }}
      >
        <h1 className="text-5xl font-bold mb-4">
          Welcome to ShopEase
        </h1>
        <p className="text-lg max-w-2xl mx-auto opacity-90">
          Your one-stop destination for quality products at the best prices
        </p>
      </section>

      {/* 2️⃣ About Section */}
      <section className="py-30 px-8 max-w-8xl mx-auto bg-white">
        <h2
          className="text-3xl font-semibold mb-10 text-center"
          style={{ color: "#005461" }}
        >
          About ShopEase
        </h2>
        <p className="text-gray-600 text-center max-w-3xl mx-auto">
          ShopEase is a modern e-commerce demo application built using Next.js
          and Express.js. It allows users to browse products, view detailed
          information, and experience a clean shopping interface.
        </p>
      </section>

      {/* 3️⃣ Features Section */}
      <section
        className="py-30 px-8"
        style={{ backgroundColor: "#0C7779" }}
      >
        <h2 className="text-3xl font-semibold text-white text-center mb-10">
          Key Features
        </h2>

        <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {[
            "Modern Shopping UI",
            "Product Listing",
            "Product Details Page",
            "Responsive Design",
          ].map((feature) => (
            <div
              key={feature}
              className="bg-white p-6 rounded-xl shadow-md text-center"
            >
              <h3
                className="font-semibold text-lg"
                style={{ color: "#005461" }}
              >
                {feature}
              </h3>
            </div>
          ))}
        </div>
      </section>

      {/* 4️⃣ Services Section */}
      <section className="py-30 px-8 max-w-8xl mx-auto bg-white">
        <h2
          className="text-3xl font-semibold mb-10 text-center"
          style={{ color: "#005461" }}
        >
          What We Offer
        </h2>
        <p className="text-gray-600 text-center max-w-3xl mx-auto">
          We offer a wide range of products including electronics, accessories,
          lifestyle items, and daily essentials — all presented in a simple
          and user-friendly shopping experience.
        </p>
      </section>

      {/* 5️⃣ How It Works */}
      <section
        className="py-30 px-8"
        style={{ backgroundColor: "#249E94" }}
      >
        <h2 className="text-3xl font-semibold text-white text-center mb-10">
          How Shopping Works
        </h2>

        <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {[
            "Browse Products",
            "Select a Product",
            "View Product Details",
            "Place Your Order",
          ].map((step, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-md text-center"
            >
              <span
                className="text-3xl font-bold block mb-2"
                style={{ color: "#249E94" }}
              >
                {index + 1}
              </span>
              <p className="text-gray-700">{step}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6️⃣ Testimonials */}
      <section className="py-30 px-20 max-w-8xl mx-auto bg-white">
        <h2
          className="text-3xl font-semibold mb-10 text-center"
          style={{ color: "#005461" }}
        >
          Customer Reviews
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="border-l-4 pl-4" style={{ borderColor: "#3BC1A8" }}>
            <p className="text-gray-600">
              “The product listing and details page look clean and professional.
              Shopping feels smooth and easy.”
            </p>
          </div>

          <div className="border-l-4 pl-4" style={{ borderColor: "#3BC1A8" }}>
            <p className="text-gray-600">
              “A great demo project for learning how to build an e-commerce
              app using Next.js.”
            </p>
          </div>
        </div>
      </section>

      {/* 7️⃣ Contact Section */}
      <section
        className="py-30 px-8 text-white text-center"
        style={{ backgroundColor: "#005461" }}
      >
        <h2 className="text-3xl font-semibold mb-10">
          Get in Touch
        </h2>
        <p>Email: support@shopease.com</p>
        <p>Phone: +880 1234 567890</p>
      </section>

    </main>
  );
}
