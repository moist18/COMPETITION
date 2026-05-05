import Link from 'next/link';
import { FaSolarPanel, FaFacebook, FaTwitter, FaLinkedin, FaInstagram } from 'react-icons/fa';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:py-16 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2">
              <FaSolarPanel className="h-8 w-8 text-yellow-400" />
              <span className="text-2xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                SolarForge
              </span>
            </div>
            <p className="mt-4 text-gray-300 text-sm">
              Empowering industries with sustainable solar energy solutions for a brighter, cleaner future.
            </p>
            <div className="flex space-x-4 mt-6">
              <a href="#" className="text-gray-400 hover:text-white">
                <span className="sr-only">Facebook</span>
                <FaFacebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <span className="sr-only">Twitter</span>
                <FaTwitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <span className="sr-only">LinkedIn</span>
                <FaLinkedin className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <span className="sr-only">Instagram</span>
                <FaInstagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-300 tracking-wider uppercase">Solutions</h3>
            <ul className="mt-4 space-y-2">
              <li><Link href="/solutions/industrial" className="text-base text-gray-400 hover:text-white">Industrial Solar</Link></li>
              <li><Link href="/solutions/commercial" className="text-base text-gray-400 hover:text-white">Commercial Solar</Link></li>
              <li><Link href="/solutions/energy-storage" className="text-base text-gray-400 hover:text-white">Energy Storage</Link></li>
              <li><Link href="/solutions/maintenance" className="text-base text-gray-400 hover:text-white">Maintenance</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-300 tracking-wider uppercase">Company</h3>
            <ul className="mt-4 space-y-2">
              <li><Link href="/about" className="text-base text-gray-400 hover:text-white">About Us</Link></li>
              <li><Link href="/careers" className="text-base text-gray-400 hover:text-white">Careers</Link></li>
              <li><Link href="/blog" className="text-base text-gray-400 hover:text-white">Blog</Link></li>
              <li><Link href="/press" className="text-base text-gray-400 hover:text-white">Press</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-300 tracking-wider uppercase">Contact</h3>
            <address className="mt-4 not-italic text-base text-gray-400">
              <p>123 Solar Avenue</p>
              <p>Jakarta, 12345</p>
              <p>Indonesia</p>
              <p className="mt-2">
                <a href="tel:+62123456789" className="hover:text-white">+62 123 456 789</a>
              </p>
              <p className="mt-1">
                <a href="mailto:info@solarforge.com" className="hover:text-white">info@solarforge.com</a>
              </p>
            </address>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-gray-800">
          <p className="text-base text-gray-400 text-center">
            &copy; {currentYear} SolarForge. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
