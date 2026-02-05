import React from 'react';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className=" text-gray-300 border-t border-[#333333] mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white">Privacy<span className="text-[#61DAFB]">First</span></h3>
            <p className="text-sm">
              Submit your questions anonymously, receive expert solutions securely.
            </p>
            <div className="flex space-x-4">
              <Facebook className="w-5 h-5 cursor-pointer hover:text-[#61DAFB] transition-colors" />
              <Twitter className="w-5 h-5 cursor-pointer hover:text-[#61DAFB] transition-colors" />
              <Instagram className="w-5 h-5 cursor-pointer hover:text-[#61DAFB] transition-colors" />
              <Linkedin className="w-5 h-5 cursor-pointer hover:text-[#61DAFB] transition-colors" />
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#61DAFB]">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-[#61DAFB] transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-[#61DAFB] transition-colors">Features</a></li>
              <li><a href="#" className="hover:text-[#61DAFB] transition-colors">Security</a></li>
              <li><a href="#" className="hover:text-[#61DAFB] transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-[#61DAFB] transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#61DAFB]">Contact Us</h3>
            <ul className="space-y-2">
              <li className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-[#AAAAAA]" />
                <span>123 Security Ave, Privacy City</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-[#AAAAAA]" />
                <span>+1 234 567 890</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-[#AAAAAA]" />
                <span>contact@privacyfirst.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#61DAFB]">Newsletter</h3>
            <p className="text-sm">Subscribe for updates on privacy and security features.</p>
            <div className="flex flex-col space-y-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-4 py-2 bg-black rounded-md focus:outline-none focus:ring-2 focus:ring-[#61DAFB]"
              />
              <button className="px-4 py-2 bg-[#1C1A1C] text-white rounded-md border border-[#61DAFB] hover:bg-[#61DAFB] hover:text-black transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-[#333333]">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm">© {new Date().getFullYear()} PrivacyFirst. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-sm hover:text-[#61DAFB] transition-colors">Privacy Policy</a>
              <a href="#" className="text-sm hover:text-[#61DAFB] transition-colors">Terms of Service</a>
              <a href="#" className="text-sm hover:text-[#61DAFB] transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;