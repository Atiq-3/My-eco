import React from 'react';

function About() {
  return (

      <footer className="bg-gray-100 text-gray-700 px-[10%] py-10 mt-12">
    
      <div className="h-[600px] w-[100%] bg-gray-100">

        {/* App Promo */}
        <div className="h-[150px] w-full bg-gray-100 flex justify-center items-center px-4">
      <div className="flex items-center gap-6 flex-wrap justify-center">
       <h3 className="font-bold text-2xl text-center md:text-left">
      For better experience, download the Swiggy app now
    </h3>
    <button className="bg-black text-white px-4 py-2 rounded">
      Download Android App
    </button>
    <button className="bg-black text-white px-4 py-2 rounded">
      Download iOS App
    </button>
  </div>
</div>



  {/* Footer Links Section */}
  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
    
    {/* Company */}
    <div>
      <h4 className="font-semibold mb-2">Company</h4>
      <ul className="space-y-1 text-sm">
        <li>About Us</li>
        <li>Careers</li>
        <li>Swiggy One</li>
        <li>Instamart</li>
        <li>Dineout</li>
        <li>Genie</li>
        <li>Minis</li>
        <li>Pyng</li>
      </ul>
    </div>

    {/* Support */}
    <div>
      <h4 className="font-semibold mb-2">Support</h4>
      <ul className="space-y-1 text-sm">
        <li>Help & Support</li>
        <li>Partner with us</li>
        <li>Ride with us</li>
      </ul>
    </div>

    {/* Legal */}
    <div>
      <h4 className="font-semibold mb-2">Legal</h4>
      <ul className="space-y-1 text-sm">
        <li>Terms & Conditions</li>
        <li>Privacy Policy</li>
        <li>Cookie Policy</li>
        <li>Investor Relations</li>
        <li>Life at Swiggy</li>
        <li>Explore with Swiggy</li>
        <li>Swiggy News</li>
        <li>Snackables</li>
      </ul>
    </div>
  </div>

  {/* Divider */}
  <hr className="my-6 border-gray-300" />

  {/* Social & Copyright */}
  <div className="flex flex-col md:flex-row justify-between items-center text-sm">
    <p>© 2025 Swiggy Limited</p>
    <div className="flex gap-4 mt-2 md:mt-0">
      <a href="#" className="hover:text-orange-500">LinkedIn</a>
      <a href="#" className="hover:text-orange-500">Instagram</a>
      <a href="#" className="hover:text-orange-500">Facebook</a>
      <a href="#" className="hover:text-orange-500">Pinterest</a>
    </div>
  </div>

  {/* Cities Section */}
  <div className="mt-6 text-sm">
    <p className="font-semibold">Available in:</p>
    <p>Bangalore, Gurgaon, Hyderabad, Delhi, Mumbai, Pune</p>
    <p>...and 679 other cities</p>
  </div>
 </div>
</footer>
  );
}

export default About;
