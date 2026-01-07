import React from "react";
import { useNavigate } from "react-router-dom";
import CheckOutlinedIcon from "@mui/icons-material/CheckOutlined";

const HomeSection3 = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full bg-gradient-to-br from-[#2b0006] via-[#4b000a] to-black py-20 px-4 sm:px-6 flex items-center justify-center">
      <div className="max-w-5xl w-full">
        {/* Heading */}
        <h1 className="text-center text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-12 md:mb-16">
          Bestsellers
        </h1>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12">
          
          {/* Hourly Plan */}
          <div className="relative rounded-3xl border border-white/20 bg-white/5 backdrop-blur-xl p-6 sm:p-7 text-white shadow-2xl flex flex-col">
            <h2 className="text-2xl sm:text-3xl font-bold text-center">
              Hourly Plan
            </h2>

            <p className="text-center text-red-400 mt-2 font-medium">
              Quickest Content
            </p>

            <p className="text-center text-white/70 mt-3 text-sm sm:text-base">
              Perfect for anyone who wants a single, fast, high-quality reel.
            </p>

            {/* Divider */}
            <div className="h-px bg-white/20 my-5" />

            {/* Features */}
            <p className="text-center text-red-400 text-xs sm:text-sm mb-4">
              WHAT'S INCLUDED
            </p>

            <ul className="space-y-3 text-sm sm:text-base flex-1">
              <li className="flex gap-3">
                <CheckOutlinedIcon className="text-red-500" /> 1 Hour Shoot
              </li>
              <li className="flex gap-3">
                <CheckOutlinedIcon className="text-red-500" /> 1 Edited Reel Delivered
              </li>
              <li className="flex gap-3">
                <CheckOutlinedIcon className="text-red-500" /> Shot on Latest iPhone
              </li>
              <li className="flex gap-3">
                <CheckOutlinedIcon className="text-red-500" /> Fast Delivery (10 mins post shoot)
              </li>
              <li className="flex gap-3">
                <CheckOutlinedIcon className="text-red-500" /> Trained & Certified Reel Maker
              </li>
              <li className="flex gap-3">
                <CheckOutlinedIcon className="text-red-500" /> Flashoot Branding Included
              </li>
            </ul>

            {/* Button */}
            <button
              onClick={() => navigate("/booking")}
              className="mt-6 mx-auto w-full sm:w-[200px] rounded-xl bg-red-700 hover:bg-red-800 transition py-3 sm:py-4 font-semibold text-base sm:text-lg flex items-center justify-center gap-2"
            >
              ₹ Book Now →
            </button>
          </div>

          {/* Half-Day Plan */}
          <div className="relative rounded-3xl border border-white/20 bg-white/5 backdrop-blur-xl p-6 sm:p-7 text-white shadow-2xl flex flex-col">
            
            {/* Badge */}
            <span className="absolute top-3 right-3 sm:top-4 sm:right-4 bg-orange-700 text-[9px] sm:text-xs px-2 py-1 rounded-full border border-red-800">
              MOST POPULAR
            </span>

            <h2 className="text-2xl sm:text-3xl font-bold text-center">
              Half-Day Plan
            </h2>

            <p className="text-center text-yellow-400 mt-2 font-medium">
              Event Essential
            </p>

            <p className="text-center text-white/70 mt-3 text-sm sm:text-base">
              Ideal for events and creators who need more time and more content.
            </p>

            {/* Divider */}
            <div className="h-px bg-white/20 my-5" />

            {/* Features */}
            <p className="text-center text-red-400 text-xs sm:text-sm mb-4">
              WHAT'S INCLUDED
            </p>

            <ul className="space-y-3 text-sm sm:text-base flex-1">
              <li className="flex gap-3">
                <CheckOutlinedIcon className="text-red-500" /> Up to 3 Hours Shoot
              </li>
              <li className="flex gap-3">
                <CheckOutlinedIcon className="text-red-500" /> 2 Edited Reels
              </li>
              <li className="flex gap-3">
                <CheckOutlinedIcon className="text-red-500" /> Shot on Latest iPhone
              </li>
              <li className="flex gap-3">
                <CheckOutlinedIcon className="text-red-500" /> Fast Delivery (10 mins post shoot)
              </li>
              <li className="flex gap-3">
                <CheckOutlinedIcon className="text-red-500" /> Trained & Certified Reel Maker
              </li>
              <li className="flex gap-3">
                <CheckOutlinedIcon className="text-red-500" /> Flashoot Branding Included
              </li>
            </ul>

            {/* Button */}
            <button
              onClick={() => navigate("/booking")}
              className="mt-6 mx-auto w-full sm:w-[200px] rounded-xl bg-red-700 hover:bg-red-800 transition py-3 sm:py-4 font-semibold text-base sm:text-lg flex items-center justify-center gap-2"
            >
              ₹ Book Now →
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default HomeSection3;
// import React from 'react'
// import { useNavigate } from "react-router-dom";
// import CheckOutlinedIcon from '@mui/icons-material/CheckOutlined';

//  const HomeSection3=() =>{
//     const navigate = useNavigate();
//   return (
//     <div className="min-h-screen w-full bg-gradient-to-br from-[#2b0006] via-[#4b000a] to-black py-16 px-6 flex items-center justify-center">
//       <div className="max-w-3xl w-full">
//         {/* Heading */}
//         <h1 className="text-center text-4xl md:text-5xl font-bold text-white mb-10">
//           Bestsellers
//         </h1>

//         {/* Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
//           {/* Hourly Plan */}
//           <div className="relative rounded-3xl border border-white/20 bg-white/5 backdrop-blur-xl p-5 text-white shadow-2xl h-[580px]">
//             <h2 className="text-3xl font-bold text-center">Hourly Plan</h2>
//             <p className="text-center text-red-400 mt-2 font-medium">
//               Quickest Content
//             </p>
//             <p className="text-center text-white/70 mt-3">
//               Perfect for anyone who want a single, fast, high-quality reel.
//             </p>

//             {/* Price */}
//             {/* <div className="text-center mt-6">
//               <p className="text-5xl font-bold text-pink-400">₹xxxx</p>
//               <p className="text-sm text-white/60 mt-1">+ GST</p>
//             </div> */}

//             {/* Divider */}
//             <div className="h-px bg-white/20 my-5" />

//             {/* Features */}
//             <p className="text-center text-red-400 text-sm mb-2">
//               WHAT'S INCLUDED
//             </p>
//             <ul className="space-y-3 text-sm">
//               <li className="flex items-center gap-3">
//                 <CheckOutlinedIcon className="text-red-500"/> 1 Hour Shoot</li>
//               <li className="flex items-center gap-3">
//                 <CheckOutlinedIcon className="text-red-500" /> 1 Edited Reel Delivered</li>
//               <li className="flex items-center gap-3">
//                 <CheckOutlinedIcon className="text-red-500"/> Shot on Latest iPhone</li>
//               <li className="flex items-center gap-3">
//                <CheckOutlinedIcon className="text-red-500"/>Fast Delivery (10 mins post shoot)
//               </li>
//               <li className="flex items-center gap-3">
//                 <CheckOutlinedIcon className="text-red-500"/> Trained and Certified Reel Maker
//               </li>
//               <li className="flex items-center gap-3">
//                 <CheckOutlinedIcon className="text-red-500"/> Flashoot Branding Included
//               </li>
//             </ul>

//             {/* Button */}
//             <button onClick={() => navigate("/booking")}
//             className="mt-6 w-[200px] rounded-xl bg-red-700 hover:bg-red-700 transition py-4 font-semibold text-lg flex items-center justify-center gap-2">
//               ₹ Book Now →
//             </button>
//           </div>

//           {/* Half-Day Plan */}
//           <div className="relative rounded-3xl border border-white/20 bg-white/5 backdrop-blur-xl p-6 text-white shadow-2xl">
//             {/* Badge */}
//             <span className="absolute top-3 right-4 bg-orange-700 text-[8px]  px-1 py-0.9 rounded-[10px] border-1 border-red-800">
//               MOST POPULAR
//             </span>

//             <h2 className="text-3xl font-bold text-center">Half-Day Plan</h2>
//             <p className="text-center text-yellow-400 mt-2 font-medium">
//               Event Essential
//             </p>
//             <p className="text-center text-white/70 mt-3">
//               Ideal for events and creators who need more time and more content.
//             </p>

//             {/* Price */}
//             {/* <div className="text-center mt-6">
//               <p className="text-5xl font-bold text-pink-400">₹xxxx</p>
//               <p className="text-sm text-white/60 mt-1">+ GST</p>
//             </div> */}

//             {/* Divider */}
//             <div className="h-px bg-white/20 my-5" />

//             {/* Features */}
//             <p className="text-center text-red-400 text-sm mb-6">
//               WHAT'S INCLUDED
//             </p>
//             <ul className="space-y-3 text-sm">
//               <li className="flex items-center gap-3">
//                 <CheckOutlinedIcon className="text-red-500"/> Up to 3 Hours Shoot</li>
//               <li className="flex items-center gap-3">
//                 <CheckOutlinedIcon className="text-red-500"/> 2 Edited Reels</li>
//               <li className="flex items-center gap-3">
//                 <CheckOutlinedIcon className="text-red-500"/> Shot on Latest iPhone</li>
//               <li className="flex items-center gap-3">
//               <CheckOutlinedIcon className="text-red-500"/> Fast Delivery (10 mins post shoot)
//               </li>
//               <li className="flex items-center gap-3">
//                 <CheckOutlinedIcon className="text-red-500"/> Trained and Certified Reel Maker
//               </li>
//               <li className="flex items-center gap-3">
//                 <CheckOutlinedIcon className="text-red-500"/> Flashoot Branding Included
//               </li>
//             </ul>

//             {/* Button */}
//             <button onClick={() => navigate("/booking")}
//             className="mt-6 w-[200px] rounded-xl bg-red-700 hover:bg-red-700 transition py-4 font-semibold text-lg flex items-center justify-center gap-2">
//               ₹ Book Now →
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
// export default HomeSection3;