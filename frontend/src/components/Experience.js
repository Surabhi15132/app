import React from "react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Calendar, MapPin } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      title: "Senior Research Analyst",
      company: "Mordor Intelligence Private Limited",
      location: "Hyderabad",
      duration: "May 2022 - Aug 2023",
      type: "Full-time",
      achievements: [
        "Conducted comprehensive healthcare market research to deliver insights and inform client strategies",
        "Led client projects and mentored colleagues in developing customized reports and technical proposals",
        "Developed market estimation and forecasting models using advanced quantitative analysis",
        "Produced well-structured technical documents in PowerPoint and Excel formats",
        "Utilized reputable healthcare databases such as CDC, WHO, NHS, World Bank, UNICEF"
      ],
      skills: ["Market Research", "Quantitative Analysis", "Forecasting", "Healthcare Analytics", "Technical Writing"]
    },
    {
      title: "Research Analyst - Level II",
      company: "Market Research Future (Wantstats Research & Media Pvt. Ltd.)",
      location: "Pune",
      duration: "May 2021 - Apr 2022",
      type: "Full-time",
      achievements: [
        "Managed client inquiries while conducting market size estimations and developing tailored technical proposals",
        "Oversaw pre-sales and post-sales communications, ensuring comprehensive and competitive proposals",
        "Delivered client-specific custom reports from initial feasibility analyses to final technical documentation",
        "Specialized in healthcare industry market analysis and business intelligence"
      ],
      skills: ["Client Management", "Pre-sales", "Market Estimation", "Business Intelligence", "Healthcare Industry"]
    },
    {
      title: "Research Analyst",
      company: "Allied Market Research, LLC",
      location: "Pune", 
      duration: "Jan 2018 - May 2021",
      type: "Full-time",
      achievements: [
        "Conducted comprehensive market research employing both secondary and primary research approaches",
        "Enabled global, regional, and country-specific market valuation and forecasting",
        "Performed pricing analysis, product evaluation, value-chain analysis, and competitive landscape assessment",
        "Executed strategy analysis, company profiling, and niche market estimation",
        "Delivered actionable insights for key developments and market opportunities"
      ],
      skills: ["Primary Research", "Secondary Research", "Competitive Analysis", "Strategy Analysis", "Global Markets"]
    },
    {
      title: "Software Quality Assurance",
      company: "DRDO - DARE Software Quality Assurance Team",
      location: "Bangalore",
      duration: "Oct 2016 - Oct 2017",
      type: "Full-time",
      achievements: [
        "Worked on defense research and development projects",
        "Ensured software quality standards and compliance",
        "Collaborated with cross-functional teams on critical defense applications"
      ],
      skills: ["Software Testing", "Quality Assurance", "Defense Projects", "Team Collaboration"]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Professional Experience
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              5+ years of experience in healthcare analytics, market research, and data-driven insights
            </p>
          </div>

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-8">
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                    <div className="mb-4 lg:mb-0">
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">
                        {exp.title}
                      </h3>
                      <h4 className="text-xl text-blue-600 font-semibold mb-3">
                        {exp.company}
                      </h4>
                      <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-6 text-gray-600">
                        <div className="flex items-center">
                          <Calendar size={16} className="mr-2" />
                          {exp.duration}
                        </div>
                        <div className="flex items-center">
                          <MapPin size={16} className="mr-2" />
                          {exp.location}
                        </div>
                        <Badge variant="outline" className="w-fit">
                          {exp.type}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h5 className="font-semibold text-gray-900 mb-3">Key Achievements:</h5>
                    <ul className="space-y-2">
                      {exp.achievements.map((achievement, achIndex) => (
                        <li key={achIndex} className="flex items-start">
                          <div className="bg-blue-600 rounded-full w-2 h-2 mt-2 mr-3 flex-shrink-0"></div>
                          <span className="text-gray-700">{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h5 className="font-semibold text-gray-900 mb-3">Skills & Technologies:</h5>
                    <div className="flex flex-wrap gap-2">
                      {exp.skills.map((skill, skillIndex) => (
                        <Badge 
                          key={skillIndex}
                          variant="secondary"
                          className="bg-blue-50 text-blue-700 hover:bg-blue-100"
                        >
                          {skill}
                        </Badge>
                      ))}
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

export default Experience;