import React from "react";
import { Card, CardContent } from "./ui/card";
import { Target, Users, TrendingUp } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              About Me
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Transforming healthcare data into meaningful insights through advanced analytics and machine learning
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                As an experienced research analyst with over 5 years in healthcare and life sciences, 
                I specialize in bridging the gap between complex data and business strategy. Currently 
                pursuing an MBA in AI & Machine Learning, I'm passionate about applying cutting-edge 
                ML techniques to solve real-world healthcare challenges.
              </p>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                My expertise spans from market research and competitive analysis to predictive modeling 
                and data-driven decision making. I've successfully led cross-functional teams and 
                delivered high-impact projects that drive business growth and innovation.
              </p>
              
              <div className="grid sm:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <Target className="text-blue-600" size={32} />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">5+ Years</h3>
                  <p className="text-gray-600 text-sm">Healthcare Analytics</p>
                </div>
                <div className="text-center">
                  <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <Users className="text-green-600" size={32} />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">50+ Projects</h3>
                  <p className="text-gray-600 text-sm">Market Research</p>
                </div>
                <div className="text-center">
                  <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <TrendingUp className="text-purple-600" size={32} />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">8.8 CGPA</h3>
                  <p className="text-gray-600 text-sm">MBA AI & ML</p>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              {/* Professional Photo */}
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1580894912989-0bc892f4efd0?w=600&h=400&fit=crop" 
                  alt="Data Scientist working on analytics project"
                  className="w-full h-80 object-cover rounded-lg shadow-lg"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="text-sm font-medium">Crafting data-driven solutions</p>
                </div>
              </div>

              <Card className="bg-gray-50 border-0 shadow-lg">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Current Focus</h3>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <div className="bg-blue-600 rounded-full w-2 h-2 mt-2 flex-shrink-0"></div>
                      <p className="text-gray-700">
                        Developing advanced ML models for healthcare predictions and risk assessment
                      </p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="bg-blue-600 rounded-full w-2 h-2 mt-2 flex-shrink-0"></div>
                      <p className="text-gray-700">
                        Specializing in recommendation systems and predictive analytics
                      </p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="bg-blue-600 rounded-full w-2 h-2 mt-2 flex-shrink-0"></div>
                      <p className="text-gray-700">
                        Transitioning from research analyst to full-stack data scientist role
                      </p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="bg-blue-600 rounded-full w-2 h-2 mt-2 flex-shrink-0"></div>
                      <p className="text-gray-700">
                        Building end-to-end ML solutions with real-world business impact
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;