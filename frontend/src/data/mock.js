// Mock data for portfolio website

export const projects = [
  {
    id: 1,
    title: "Age & Gender Impact on Cardiovascular Disease Prediction in Indian Population Using Machine Learning",
    description: "This project focuses on predicting cardiovascular disease (CVD) in the Indian population by analyzing the impact of age and gender along with other clinical factors. Using a multispecialty hospital dataset from India with 1000 subjects, the study compares 7 ML models with XGBoost achieving 99% accuracy. The research demonstrates that age and gender inclusion improves model performance by 1.5% accuracy, providing meaningful predictive power for early heart disease detection.",
    category: "Healthcare ML",
    technologies: ["Python", "Scikit-learn", "XGBoost", "Pandas", "Matplotlib", "Seaborn", "Flask"],
    features: [
      "Comprehensive analysis of age and gender impact on CVD prediction accuracy",
      "Comparison of 7 ML models: Logistic Regression, Decision Tree, Random Forest, SVM, KNN, XGBoost, Naive Bayes",
      "Clinical dataset with 12 key features including BP, cholesterol, ECG, chest pain type",
      "Web application deployment for real-time CVD risk prediction using Render",
      "Feature importance analysis confirming age and gender predictive power"
    ],
    results: {
      bestModel: "XGBoost",
      accuracy: "99%",
      rocAuc: "0.9997",
      improvement: "1.5% with age/gender",
      deployment: "Live web app"
    },
    github: "https://github.com/Surabhi15132/MBA-Final-Year-ML-Project/tree/main",
    demo: "https://cvd-prediction-s8jr.onrender.com/",
    image: "https://images.unsplash.com/photo-1460672985063-6764ac8b9c74?w=500&h=300&fit=crop",
    status: "Completed"
  },
  {
    id: 2,
    title: "Almaty House Price Prediction",
    description: "Developed a comprehensive house price prediction model for Almaty, Kazakhstan real estate market using advanced regression techniques and feature engineering. Compared multiple ML algorithms with Gradient Boosting Regressor achieving the best balance of accuracy and generalization with 84% R² score and robust performance across test data.",
    category: "Real Estate Analytics",
    technologies: ["Python", "Scikit-learn", "XGBoost", "Pandas", "Matplotlib", "Seaborn"],
    features: [
      "Comprehensive model comparison: Linear Regression, Random Forest, Gradient Boosting",
      "Best model: Gradient Boosting Regressor with optimal generalization and robustness",
      "Advanced feature engineering and data preprocessing for Almaty real estate market",
      "Performance evaluation using R² score and Mean Absolute Error metrics",
      "Detailed model analysis showing trade-off between accuracy and overfitting prevention"
    ],
    results: {
      bestModel: "Gradient Boosting",
      testR2: "0.84 (84%)",
      testMAE: "0.124",
      performance: "Best trade-off model",
      modelsCompared: "3 algorithms tested"
    },
    github: "https://github.com/Surabhi15132/almaty-house-price-prediction",
    demo: "https://www.kaggle.com/code/surabhipandey15132/almaty-house-price-prediction",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=500&h=300&fit=crop",
    status: "Completed"
  },
  {
    id: 3,
    title: "Gurgaon House Price Prediction",
    description: "Developed a comprehensive house price prediction model by scraping real estate data from 99acres for Gurgaon city. Applied advanced regression techniques and feature engineering to predict property values with high accuracy.",
    category: "Real Estate Analytics",
    technologies: ["Python", "BeautifulSoup", "Selenium", "Scikit-learn", "XGBoost", "Plotly"],
    features: [
      "Web scraping of 50,000+ property listings from 99acres",
      "Advanced feature engineering including location scoring and amenity analysis",
      "Multiple regression models comparison (Linear, Random Forest, XGBoost)",
      "Interactive price prediction dashboard with area-wise insights",
      "Market trend analysis and price forecasting for different localities"
    ],
    results: {
      accuracy: "91.2%",
      mae: "₹8.5 lakhs",
      dataPoints: "50,000+ properties",
      localities: "100+ areas covered"
    },
    github: "https://github.com/Surabhi15132/gurgaon-house-price-prediction",
    demo: "#",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=500&h=300&fit=crop",
    status: "Completed"
  },
  {
    id: 4,
    title: "YouTube Comment Sentiment Analysis",
    description: "Implemented advanced NLP techniques to analyze sentiment patterns in YouTube comments across different video categories. Built real-time sentiment tracking system with comprehensive emotion detection capabilities.",
    category: "NLP & Sentiment Analysis",
    technologies: ["Python", "NLTK", "spaCy", "BERT", "YouTube API", "Streamlit", "MongoDB"],
    features: [
      "Real-time YouTube comment extraction using YouTube Data API",
      "Multi-class sentiment classification (Positive, Negative, Neutral)",
      "Emotion detection including joy, anger, fear, sadness, surprise",
      "Topic modeling to identify key discussion themes",
      "Interactive dashboard for sentiment trend visualization"
    ],
    results: {
      accuracy: "89.7%",
      commentsAnalyzed: "1M+",
      channels: "500+ analyzed",
      languages: "5 supported"
    },
    github: "https://github.com/Surabhi15132/youtube-sentiment-analysis",
    demo: "#",
    image: "https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=500&h=300&fit=crop",
    status: "Completed"
  },
  {
    id: 5,
    title: "Swiggy Delivery Time Prediction",
    description: "Created a machine learning model to predict food delivery times for Swiggy orders by analyzing historical delivery data, restaurant factors, weather conditions, and real-time traffic patterns.",
    category: "Operations Analytics",
    technologies: ["Python", "Scikit-learn", "LightGBM", "GeoPandas", "Weather API", "Plotly"],
    features: [
      "Multi-factor delivery time prediction including distance, weather, traffic",
      "Restaurant preparation time modeling based on cuisine and order complexity",
      "Dynamic delivery boy allocation optimization",
      "Real-time traffic integration using Google Maps API",
      "Weather impact analysis on delivery performance"
    ],
    results: {
      accuracy: "88.4%",
      mae: "4.2 minutes",
      orders: "500K+ analyzed",
      improvement: "12% delivery time accuracy"
    },
    github: "https://github.com/Surabhi15132/swiggy-delivery-prediction",
    demo: "#",
    image: "https://images.unsplash.com/photo-1617347454431-f49d7ff5c3b1?w=500&h=300&fit=crop",
    status: "Completed"
  },
  {
    id: 6,
    title: "Uber Demand Prediction System",
    description: "Built a comprehensive demand forecasting system for ride-sharing services using time series analysis, weather data, and event information to predict surge pricing and driver allocation needs across different city zones.",
    category: "Time Series Analytics",
    technologies: ["Python", "Prophet", "XGBoost", "GeoPandas", "Weather API", "Plotly", "Apache Spark"],
    features: [
      "Multi-zone demand forecasting using historical ride data",
      "Weather impact analysis on ride demand patterns",
      "Event-based surge prediction (concerts, sports, holidays)",
      "Real-time demand visualization dashboard with heatmaps",
      "Driver allocation optimization based on predicted demand"
    ],
    results: {
      accuracy: "89.3%",
      mae: "12.5 rides/hour",
      zones: "200+ city zones",
      improvement: "18% demand forecast accuracy"
    },
    github: "https://github.com/Surabhi15132/uber-demand-prediction",
    demo: "#",
    image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=500&h=300&fit=crop",
    status: "Completed"
  }
];

export const education = [
  {
    degree: "Master of Business Administration",
    specialization: "Artificial Intelligence and Machine Learning",
    institution: "Dr. D. Y. Patil Vidyapeeth",
    location: "Pune, India",
    duration: "Jan 2023 - Apr 2025",
    grade: "CGPA: 8.8/10",
    achievements: ["Final Grade A", "GPA: 4.39/5.0"],
    coursework: ["Machine Learning", "Deep Learning", "Business Analytics", "Strategic Management", "Data Mining"]
  },
  {
    degree: "Master of Computer Application",
    institution: "MET College of Engineering",
    location: "Nasik, India", 
    duration: "2010 - 2013",
    grade: "72% (GPA: 3.6/5.0)",
    coursework: ["Software Engineering", "Database Management", "Computer Networks", "Algorithm Design", "System Analysis"]
  },
  {
    degree: "Bachelor of Computer Science",
    institution: "HAL College of Science & Commerce",
    location: "Nashik, India",
    duration: "2007 - 2010", 
    grade: "70% (GPA: 3.5/5.0)",
    coursework: ["Programming Fundamentals", "Data Structures", "Computer Organization", "Operating Systems", "Mathematics"]
  }
];

export const personalInfo = {
  name: "Surabhi Pandey",
  title: "Data Scientist & Machine Learning Engineer",
  location: "Pune, India",
  phone: "+91-7744912535",
  email: "surabhi.pandey@email.com", // Mock email since CV shows placeholder
  linkedin: "https://www.linkedin.com/in/surabhi-pandey-4349a311a/",
  github: "https://github.com/Surabhi15132",
  medium: "https://medium.com/@surabhi15132",
  kaggle: "https://www.kaggle.com/surabhipandey15132"
};