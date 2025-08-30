import React from "react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Code, Database, BarChart3, Brain } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming & Development",
      icon: <Code size={24} />,
      color: "bg-blue-100 text-blue-600",
      skills: ["Python", "SQL", "Pandas", "NumPy", "Scikit-learn", "TensorFlow", "PyTorch", "Git"]
    },
    {
      title: "Data Analysis & Modeling",
      icon: <BarChart3 size={24} />,
      color: "bg-green-100 text-green-600", 
      skills: ["Data Cleaning", "EDA", "Statistical Analysis", "Model Evaluation", "Forecasting", "Time Series", "A/B Testing"]
    },
    {
      title: "Machine Learning",
      icon: <Brain size={24} />,
      color: "bg-purple-100 text-purple-600",
      skills: ["Supervised Learning", "Unsupervised Learning", "Deep Learning", "NLP", "Computer Vision", "Recommendation Systems", "XGBoost"]
    },
    {
      title: "Business Intelligence",
      icon: <Database size={24} />,
      color: "bg-orange-100 text-orange-600",
      skills: ["Market Research", "Competitive Analysis", "PowerBI", "Excel", "Tableau", "Healthcare Analytics", "Strategy Analysis"]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Technical Skills
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              A comprehensive toolkit for data science, machine learning, and business analytics
            </p>
          </div>

          {/* Professional Photo with Data Analysis */}
          <div className="mb-16">
            <div className="relative max-w-4xl mx-auto">
              <img 
                src="https://images.unsplash.com/photo-1590098563176-07884b06d7f7?w=800&h=400&fit=crop" 
                alt="Data analyst working with charts and analytics on computer"
                className="w-full h-64 object-cover rounded-lg shadow-lg"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent rounded-lg"></div>
              <div className="absolute left-6 top-6 text-white">
                <h3 className="text-2xl font-bold mb-2">Transforming Data into Insights</h3>
                <p className="text-lg opacity-90">Advanced analytics and machine learning in action</p>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {skillCategories.map((category, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-8">
                  <div className="flex items-center mb-6">
                    <div className={`${category.color} rounded-full p-3 mr-4`}>
                      {category.icon}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">
                      {category.title}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <Badge 
                        key={skillIndex}
                        variant="secondary"
                        className="bg-gray-100 text-gray-700 hover:bg-gray-200 px-3 py-1"
                      >
                        {skill}
                      </Badge>
                    ))}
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

export default Skills;