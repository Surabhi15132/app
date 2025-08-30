import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "./ui/button";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollTo = (elementId) => {
    document.getElementById(elementId)?.scrollIntoView({ 
      behavior: 'smooth' 
    });
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-b border-gray-200 z-50">
      <div className="container mx-auto px-6 py-4">
        <nav className="flex items-center justify-between">
          <div className="font-bold text-xl text-gray-900">
            Surabhi Pandey
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollTo('about')}
              className="text-gray-700 hover:text-gray-900 transition-colors"
            >
              About
            </button>
            <button 
              onClick={() => scrollTo('skills')}
              className="text-gray-700 hover:text-gray-900 transition-colors"
            >
              Skills
            </button>
            <button 
              onClick={() => scrollTo('experience')}
              className="text-gray-700 hover:text-gray-900 transition-colors"
            >
              Experience
            </button>
            <button 
              onClick={() => scrollTo('projects')}
              className="text-gray-700 hover:text-gray-900 transition-colors"
            >
              Projects
            </button>
            <button 
              onClick={() => scrollTo('education')}
              className="text-gray-700 hover:text-gray-900 transition-colors"
            >
              Education
            </button>
            <Button 
              onClick={() => scrollTo('contact')}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              Contact
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </Button>
        </nav>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-gray-200 py-4">
            <div className="flex flex-col space-y-4 px-6">
              <button 
                onClick={() => scrollTo('about')}
                className="text-gray-700 hover:text-gray-900 transition-colors text-left"
              >
                About
              </button>
              <button 
                onClick={() => scrollTo('skills')}
                className="text-gray-700 hover:text-gray-900 transition-colors text-left"
              >
                Skills
              </button>
              <button 
                onClick={() => scrollTo('experience')}
                className="text-gray-700 hover:text-gray-900 transition-colors text-left"
              >
                Experience
              </button>
              <button 
                onClick={() => scrollTo('projects')}
                className="text-gray-700 hover:text-gray-900 transition-colors text-left"
              >
                Projects
              </button>
              <button 
                onClick={() => scrollTo('education')}
                className="text-gray-700 hover:text-gray-900 transition-colors text-left"
              >
                Education
              </button>
              <Button 
                onClick={() => scrollTo('contact')}
                className="bg-blue-600 hover:bg-blue-700 text-white w-fit"
              >
                Contact
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;