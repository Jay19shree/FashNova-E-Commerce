import React from 'react';
import { assets } from '../assets/assets';

const Footer = () => {
  return (
    <div className="my-10 mt-40 text-sm">
      <div className="flex justify-between items-start gap-10 flex-wrap">
        {/* Logo + About */}
        <div className="flex-1 min-w-[250px]">
          <img src={assets.logo} className="mb-5 w-32" alt="" />
          <p className="text-gray-600">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Cupiditate, quas.
          </p>
        </div>

        {/* Company Links */}
        <div className="flex-1 min-w-[150px]">
          <p className="text-xl font-medium mb-5">COMPANY</p>
          <ul className="flex flex-col gap-1 text-gray-600">
            <li>Home</li>
            <li>About Us</li>
            <li>Delivery</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        {/* Contact */}
        <div className="flex-1 min-w-[150px]">
          <p className="text-xl font-medium mb-5">GET IN TOUCH</p>
          <ul className="flex flex-col gap-1 text-gray-600">
            <li>1234567890</li>
            <li>abc@gmail.com</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Footer;
