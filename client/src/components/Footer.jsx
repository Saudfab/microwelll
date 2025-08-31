import React from "react";
import { Link } from "react-router-dom";
import { 
  FaPhoneAlt, 
  FaEnvelope, 
  FaMapMarkerAlt, 
  FaLinkedinIn, 
  FaInstagram, 
  FaFacebookF 
} from "react-icons/fa";
import { logo } from "../assets";
import { motion } from "framer-motion";

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

const Footer = () => {
  return (
    <motion.footer
      variants={fadeIn}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className="bg-[#E6EBF1] text-black pt-10 pb-6"
    >
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
{/* Column 1: Contact Info */}
<div>
  <h3 className="text-lg font-bold text-blue-500 mb-3">Contact Info</h3>
  <p className="flex items-start gap-2 text-base mb-2 text-gray-1000">
    <FaMapMarkerAlt className="mt-1 text-blue-300 flex-shrink-0" />
    B-3, Pandit Jawaharlal Nehru Rd, Patel Park, Vakola,
    Santacruz East, Mumbai, Maharashtra 400055
  </p>
  <p className="flex items-center gap-2 text-base mb-2 text-gray-1000">
    <FaPhoneAlt className="text-blue-300 flex-shrink-0" />
    <a href="tel:+917715068534" className="hover:text-blue-500">
      +91 77150 68534
    </a>{" "}
    /{" "}
    <a href="tel:+917715068533" className="hover:text-blue-500">
      +91 77150 68533
    </a>
  </p>
  <p className="flex items-center gap-2 text-base text-gray-1000">
  <FaEnvelope className="text-blue-300 flex-shrink-0" />
  <a href="mailto:only4rizvi@gmail.com" className="hover:text-blue-400">
    only4rizvi@gmail.com
  </a>
</p>

</div>

        {/* Column 2: Embedded Map */}
        <div>
          <h3 className="text-lg font-bold text-blue-500 mb-3">Location</h3>
          <div className="rounded-md overflow-hidden shadow-lg">
            <iframe
              className="w-full h-40"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3648.013316561486!2d72.36534607511972!3d23.889146478576023!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395cf5d26bab9f2d%3A0x4e5fe7c737ce0583!2sMICRO-WELL%20INDUSTRIES!5e0!3m2!1sen!2sin!4v1756285053695!5m2!1sen!2sin" 
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Microwell Location"
            ></iframe>
          </div>
        </div>

        {/* Column 3: Logo & Social */}
<div>
  <img src={logo} alt="Microwell Logo" className="w-52 mb-4 mt-2" />
  <h3 className="text-lg font-bold text-blue-500 mb-2 mt-4">Contact Us</h3>
  <div className="flex space-x-4 text-xl text-gray-800">
    <motion.a
      whileHover={{ scale: 1.2, color: "#3b82f6" }}
      href="https://www.linkedin.com/company/microwell-industries"
      target="_blank"
      rel="noopener noreferrer"
    >
      <FaLinkedinIn />
    </motion.a>
    <motion.a
      whileHover={{ scale: 1.2, color: "#E4405F" }} // Instagram pink
      href="https://www.instagram.com/"
      target="_blank"
      rel="noopener noreferrer"
    >
      <FaInstagram />
    </motion.a>
    <motion.a
      whileHover={{ scale: 1.2, color: "#1877F2" }} // Facebook blue
      href="https://www.facebook.com/"
      target="_blank"
      rel="noopener noreferrer"
    >
      <FaFacebookF />
    </motion.a>
  </div>
</div>

        {/* Column 4: Quick Links */}
        <div>
          <h3 className="text-lg font-bold text-blue-500 mb-3">Quick Links</h3>
          <ul className="space-y-2 text-base text-gray-1000">
            {["Home", "About", "Products", "Services", "Contact"].map((item, idx) => (
              <motion.li
                key={idx}
                whileHover={{ x: 5, color: "#60a5fa" }}
                transition={{ duration: 0.2 }}
              >
                <Link to={`/${item.toLowerCase() === "home" ? "" : item.toLowerCase()}`}>
                  {item}
                </Link>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="text-center text-sm text-gray-900 mt-8 border-t border-gray-700 pt-4">
        © {new Date().getFullYear()} Microwell Industries. All rights reserved.
      </div>
    </motion.footer>
  );
};

export default Footer;
