
import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const resourcesRef = useRef<HTMLDivElement>(null);

  // Close resources dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (resourcesRef.current && !resourcesRef.current.contains(event.target as Node)) {
        setResourcesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white shadow-md py-2"
          : "bg-transparent py-4"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-md bg-thinkbridge-600 flex items-center justify-center">
              <span className="text-white font-bold">TB</span>
            </div>
            <span className="font-bold text-xl text-foreground">ThinkBridge</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link to="/about" className="font-medium hover:text-thinkbridge-700 transition-colors">
              About
            </Link>
            <Link to="/subjects" className="font-medium hover:text-thinkbridge-700 transition-colors">
              Subjects
            </Link>
            <Link to="/pricing" className="font-medium hover:text-thinkbridge-700 transition-colors">
              Pricing
            </Link>
            
            {/* Resources Dropdown */}
            <div className="relative" ref={resourcesRef}>
              <button
                className="font-medium hover:text-thinkbridge-700 transition-colors flex items-center gap-1"
                onClick={() => setResourcesOpen(!resourcesOpen)}
              >
                Resources
                <ChevronDown size={16} className={`transition-transform ${resourcesOpen ? "rotate-180" : ""}`} />
              </button>
              {resourcesOpen && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-lg shadow-lg border py-2 z-50">
                  <Link
                    to="/blog"
                    className="block px-4 py-2 hover:bg-gray-50 text-sm"
                    onClick={() => setResourcesOpen(false)}
                  >
                    Blog
                  </Link>
                  <Link
                    to="/resources"
                    className="block px-4 py-2 hover:bg-gray-50 text-sm"
                    onClick={() => setResourcesOpen(false)}
                  >
                    Free Study Guides
                  </Link>
                  <hr className="my-2" />
                  <Link
                    to="/french-level-test"
                    className="block px-4 py-2 hover:bg-gray-50 text-sm"
                    onClick={() => setResourcesOpen(false)}
                  >
                    🇫🇷 French Level Test
                  </Link>
                  <Link
                    to="/math-readiness-quiz"
                    className="block px-4 py-2 hover:bg-gray-50 text-sm"
                    onClick={() => setResourcesOpen(false)}
                  >
                    📊 Math Readiness Quiz
                  </Link>
                </div>
              )}
            </div>

            <Link to="/join-tutor" className="font-medium hover:text-thinkbridge-700 transition-colors">
              Join as Tutor
            </Link>
            <Link to="/book" className="btn-primary">
              Book a Tutor
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-full hover:bg-gray-100"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-white p-4 shadow-md">
          <nav className="flex flex-col gap-2">
            <Link
              to="/about"
              className="p-2 hover:bg-gray-100 rounded"
              onClick={() => setIsMenuOpen(false)}
            >
              About
            </Link>
            <Link
              to="/subjects"
              className="p-2 hover:bg-gray-100 rounded"
              onClick={() => setIsMenuOpen(false)}
            >
              Subjects
            </Link>
            <Link
              to="/pricing"
              className="p-2 hover:bg-gray-100 rounded"
              onClick={() => setIsMenuOpen(false)}
            >
              Pricing
            </Link>
            
            {/* Mobile Resources Section */}
            <div className="border-t border-b py-2 my-1">
              <p className="px-2 text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">Resources</p>
              <Link
                to="/blog"
                className="p-2 hover:bg-gray-100 rounded block text-sm"
                onClick={() => setIsMenuOpen(false)}
              >
                Blog
              </Link>
              <Link
                to="/resources"
                className="p-2 hover:bg-gray-100 rounded block text-sm"
                onClick={() => setIsMenuOpen(false)}
              >
                Free Study Guides
              </Link>
              <Link
                to="/french-level-test"
                className="p-2 hover:bg-gray-100 rounded block text-sm"
                onClick={() => setIsMenuOpen(false)}
              >
                🇫🇷 French Level Test
              </Link>
              <Link
                to="/math-readiness-quiz"
                className="p-2 hover:bg-gray-100 rounded block text-sm"
                onClick={() => setIsMenuOpen(false)}
              >
                📊 Math Readiness Quiz
              </Link>
            </div>
            
            <Link
              to="/join-tutor"
              className="p-2 hover:bg-gray-100 rounded"
              onClick={() => setIsMenuOpen(false)}
            >
              Join as Tutor
            </Link>
            <Link
              to="/book"
              className="btn-primary text-center mt-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Book a Tutor
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
