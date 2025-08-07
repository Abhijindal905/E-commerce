import React from 'react';
import { FaLinkedin, FaGithub, FaWhatsapp, FaEnvelope } from 'react-icons/fa';

function Footer() {
  return (
    <footer className="bg-gradient-to-br from-green-50 to-green-100 py-8 px-4 border-t border-gray-200 mt-10">
      <div className="max-w-6xl mx-auto flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        
        {/* Left Side: Brand Info */}
        <div className="text-center sm:text-left">
          <h2 className="text-xl font-semibold text-green-800">Abhishek Kumar Jindal</h2>
          <p className="text-sm text-gray-600 mt-1">Full Stack Developer | Backend Enthusiast</p>
        </div>

        {/* Right Side: Social Icons */}
        <div className="flex justify-center sm:justify-end items-center gap-6 text-2xl">
          <a
            href="https://www.linkedin.com/in/abhishek-kumar-jindal-274a9b278/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 hover:text-blue-900 transition-transform transform hover:scale-110"
            title="LinkedIn"
          >
            <FaLinkedin />
          </a>

          <a
            href="https://github.com/Abhijindal905"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-800 hover:text-black transition-transform transform hover:scale-110"
            title="GitHub"
          >
            <FaGithub />
          </a>

          <a
            href="https://wa.me/917976954594"
            target="_blank"
            rel="noopener noreferrer"
            className="text-green-600 hover:text-green-800 transition-transform transform hover:scale-110"
            title="WhatsApp"
          >
            <FaWhatsapp />
          </a>

          <a
            href="mailto:abhijindal905@gmail.com"
            className="text-red-600 hover:text-red-800 transition-transform transform hover:scale-110"
            title="Gmail"
          >
            <FaEnvelope />
          </a>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="mt-6 text-center text-sm text-gray-500">
        &copy; {new Date().getFullYear()} Abhishek Kumar Jindal. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
