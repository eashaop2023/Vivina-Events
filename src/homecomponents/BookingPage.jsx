import React, { useState } from "react";
import CheckOutlinedIcon from '@mui/icons-material/CheckOutlined';
import LocalSeeOutlinedIcon from '@mui/icons-material/LocalSeeOutlined';
import QueryBuilderOutlinedIcon from '@mui/icons-material/QueryBuilderOutlined';
import AutoAwesomeOutlinedIcon from '@mui/icons-material/AutoAwesomeOutlined';
import axios from "axios";



 const BookingPage=()=> {
  // form states
    const[name,setName]=useState('');
    const[number,setNumber]=useState('');
    const[email,setEmail]=useState('');
    const[occasion,setOccasion]=useState('');
    const[city,setCity]=useState('');
    const[date,setDate]=useState('');
   
    const[showPopup, setShowPopup]=useState(false);

    // submit event
    const handleSubmit=async(e)=>{
      e.preventDefault();
      
      const data={
        FullName:name,
        Number:number,
        Email:email,
        Occasion:occasion,
        City:city,
        Date:date
      };
      try{
        await axios.post(
          "https://api.sheetbest.com/sheets/bd230781-5e9a-4a5b-9620-29424192e2ad",data
        );
        setShowPopup(true);

        setName('');
        setNumber('');
        setEmail('');
        setOccasion('');
        setCity('');
        setDate('');
      }catch(error){
        console.log("submit Error:",error);
        alert("Something went wrong. Please try again.")
      }
    };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,#7a0d0d,#2b0000)] text-white px-4 sm:px-6">
      <div className="max-w-7xl mx-auto py-10 sm:py-14 lg:py-20">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-xs sm:text-sm mb-5 border-1 border-orange-800/100">
            <LocalSeeOutlinedIcon className="text-red-500"/>Book Reel-Makers™ Instantly
          </span>

          <h1 className="font-bold leading-tight text-2xl sm:text-4xl lg:text-5xl">
            Transform Your Vision into <br />
            <span className="text-red-500">Stunning Reels</span>
          </h1>

          <p className="mt-4 text-sm sm:text-base text-white/80 max-w-xl sm:max-w-2xl mx-auto">
            Connect with professional content creators and transform your vision
            into stunning reels.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mt-12">
          {[
            {
              
              title: "High-Quality Content",
              desc: "Shot on latest iPhones for cinematic-quality short videos with top-tier clarity and stabilisation.",
              icon: <LocalSeeOutlinedIcon />
            },
            {
              title: "Instant Delivery",
              desc: "No waiting, no hassle! 24/7 service — because events don’t wait.",
              icon: <QueryBuilderOutlinedIcon />
            },
            {
              title: "Professional Editing",
              desc: "Expert editing to make your content stand out with perfect transitions and effects.",
              icon: <AutoAwesomeOutlinedIcon />
            }
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-4 text-center w-[280px] h-[180px]"
            >
            <div className="flex items-center gap-2 mb-1">
              <span className="text-red-500 text-2xl">
                {item.icon}
              </span>
              <h3 className="font-semibold text-base sm:text-2xl">
                {item.title}
              </h3>
            </div>
              <p className="text-xs sm:text-sm text-white/80">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-3 sm:gap-6 mt-8 text-xs sm:text-sm text-white/80">
          <div><span className="text-red-700 mr-1"><CheckOutlinedIcon/></span>100% Satisfaction Guaranteed</div>
          <div><span className="text-red-700 mr-1"><CheckOutlinedIcon/></span>Professional Equipment</div>
          <div><span className="text-red-700 mr-1"><CheckOutlinedIcon/></span>Quick Turnaround</div>
        </div>


        {/* Form  */}
        <form autoComplete="off" onSubmit={handleSubmit}>
        <div className="max-w-lg mx-auto mt-16 sm:mt-20 bg-white/10 backdrop-blur-xl rounded-2xl p-5 sm:p-8">
          <div className="space-y-4">

            <div>
              <label className="text-xs sm:text-sm">FullName</label>
              <input
                className="w-full mt-1 p-3 rounded-lg bg-black/10 outline-none text-sm"
                type="text" placeholder="Enter your name"
                onChange={(e)=>setName(e.target.value)} value={name}
              /></div>

            <div>
              <label className="text-xs sm:text-sm">Number </label>
              <div className="flex flex-col sm:flex-row gap-2 mt-1">
                <select className="p-3 rounded-lg bg-black/10 outline-none text-sm sm:w-28">
                  <option>IN +91</option>
                </select>
                <input
                  className="flex-1 p-3 rounded-lg bg-black/10 outline-none text-sm"
                  type="tel" placeholder="Enter phone number"
                  onChange={(e)=>setNumber(e.target.value)} value={number}
                /></div> </div>

            <div>
              <label className="text-xs sm:text-sm">Email</label>
              <input
                className="w-full mt-1 p-3 rounded-lg bg-black/10 outline-none text-sm"
                type="email" placeholder="Enter your name"
                onChange={(e)=>setEmail(e.target.value)} value={email}
              />
            </div>

            <div>
              <label className="text-xs sm:text-sm">Occasion</label>
              <select className="w-full mt-1 p-3 rounded-lg bg-black/10 outline-none text-sm "
              onChange={(e)=>setOccasion(e.target.value)} value={occasion}>
                <option value="" className="bg-red-300 text-white">Select occasion</option>
                <option value="Wedding" className="bg-red-300 text-white">Wedding</option>
                <option value="Birthday" className="bg-red-300 text-white">Birthday</option>
                <option value="Flashoot" className="bg-red-300 text-white">Flashoot</option>
                <option value="Corporate Event" className="bg-red-300 text-white">Corporate Event</option>
              </select>
            </div>

            <div>
              <label className="text-xs sm:text-sm">City</label>
              <input className="w-full mt-1 p-3 rounded-lg bg-black/10 outline-none text-sm"
              type="text" placeholder="enter your city"
              onChange={(e)=>setCity(e.target.value)} value={city}/>  
            </div>

            <div>
              <label className="text-xs sm:text-sm">Date</label>
              <input
                className="w-full mt-1 p-3 rounded-lg bg-black/10 outline-none text-sm [color-scheme:dark]"
                type="date" onChange={(e)=>setDate(e.target.value)} value={date}
              />
            </div>

            {showPopup && (
              <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
                <div className="bg-white text-black p-6 rounded-xl w-[300px] text-center">
                  <h2 className="text-lg font-semibold mb-2">Success ✨🎉</h2>
                  <p className="text-sm mb-4">
                    Your enquiry has been submitted successfully.
                  </p>
                  <button
                    onClick={() => setShowPopup(false)}
                    className="px-6 py-2 bg-green-600 text-white rounded-lg"
                  >
                    ok
                  </button>
                </div>
              </div>
            )}
            <button type="submit" className="w-[200px]  mt-4 py-3 sm:py-4 rounded-lg border-1px border-red-800/100 font-semibold text-sm sm:text-base bg-gradient-to-r from-red-600 to-red-500 hover:opacity-90">
              Submit Enquiry
            </button>
          </div>
        </div>
        </form>
      </div>
    </div>
  );
}
export default BookingPage;