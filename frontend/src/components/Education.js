import React from "react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { GraduationCap, Calendar, MapPin } from "lucide-react";
import { education } from "../data/mock";

const Education = () => {
  return (
    <section id="education" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Education
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Strong academic foundation in computer science, AI, and business analytics
            </p>
          </div>

          <div className="space-y-8">
            {education.map((edu, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-8">
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
                    <div className="flex-1">
                      <div className="flex items-start mb-4">
                        <div className="bg-blue-100 rounded-full p-3 mr-4 mt-1">
                          <GraduationCap className="text-blue-600" size={24} />
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-gray-900 mb-1">
                            {edu.degree}
                          </h3>
                          {edu.specialization && (
                            <p className="text-lg text-blue-600 font-semibold mb-2">
                              Specialization: {edu.specialization}
                            </p>
                          )}
                          <h4 className="text-xl text-gray-700 font-medium mb-3">
                            {edu.institution}
                          </h4>
                          <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-6 text-gray-600 mb-4">
                            <div className="flex items-center">
                              <Calendar size={16} className="mr-2" />
                              {edu.duration}
                            </div>
                            <div className="flex items-center">
                              <MapPin size={16} className="mr-2" />
                              {edu.location}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="ml-16">
                        <div className="mb-4">
                          <Badge className="bg-green-100 text-green-800 text-lg px-3 py-1">
                            {edu.grade}
                          </Badge>
                        </div>

                        {edu.achievements && (
                          <div className="mb-4">
                            <h5 className="font-semibold text-gray-900 mb-2">Achievements:</h5>
                            <div className="flex flex-wrap gap-2">
                              {edu.achievements.map((achievement, achIndex) => (
                                <Badge 
                                  key={achIndex}
                                  variant="outline"
                                  className="bg-blue-50 text-blue-700 border-blue-200"
                                >
                                  {achievement}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}

                        {edu.coursework && (
                          <div>
                            <h5 className="font-semibold text-gray-900 mb-2">Key Coursework:</h5>
                            <div className="flex flex-wrap gap-2">
                              {edu.coursework.map((course, courseIndex) => (
                                <Badge 
                                  key={courseIndex}
                                  variant="secondary"
                                  className="bg-gray-100 text-gray-700 hover:bg-gray-200"
                                >
                                  {course}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;