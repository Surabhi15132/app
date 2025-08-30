// Mock data for portfolio website

export const projects = [
  {
    id: 1,
    title: "CVD Risk Prediction Using Machine Learning",
    description: "Implemented and compared various ML models including Logistic Regression, Decision Tree, Random Forest, SVM, KNN, Gaussian Naive Bayes, and XGBoost for cardiovascular disease prediction. XGBoost achieved the highest accuracy with near-perfect ROC-AUC scores.",
    category: "Healthcare ML",
    technologies: ["Python", "Scikit-learn", "XGBoost", "Pandas", "Matplotlib", "Seaborn"],
    features: [
      "Comprehensive model comparison across 7 different algorithms",
      "Hyperparameter tuning for optimal performance",
      "Age and gender impact analysis on prediction accuracy",
      "ROC-AUC score optimization achieving near-perfect results",
      "Feature importance analysis and model interpretability"
    ],
    results: {
      accuracy: "94.5%",
      rocAuc: "0.98",
      bestModel: "XGBoost",
      dataPoints: "70,000+ patient records"
    },
    github: "https://github.com/surabhi-pandey/cvd-risk-prediction",
    demo: "#",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=500&h=300&fit=crop",
    status: "Completed"
  },
  {
    id: 2,
    title: "Health & Wellness Recommendation System",
    description: "Built an intelligent recommendation system that provides personalized health and wellness suggestions based on user health metrics, lifestyle patterns, and medical history using collaborative and content-based filtering.",
    category: "Healthcare ML",
    technologies: ["Python", "TensorFlow", "Scikit-learn", "Flask", "MongoDB", "Pandas"],
    features: [
      "Hybrid recommendation engine combining collaborative and content-based filtering",
      "Real-time health metric analysis and personalized suggestions",
      "Integration with wearable device data (fitness trackers, smartwatches)",
      "Dietary recommendation based on health conditions and preferences",
      "Exercise routine suggestions tailored to individual fitness levels"
    ],
    results: {
      accuracy: "87.3%",
      userSatisfaction: "92%",
      recommendations: "15,000+ generated",
      users: "2,500+ active users"
    },
    github: "https://github.com/surabhi-pandey/health-wellness-recommender",
    demo: "#",
    image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=500&h=300&fit=crop",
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
    github: "https://github.com/surabhi-pandey/gurgaon-house-price-prediction",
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
    github: "https://github.com/surabhi-pandey/youtube-sentiment-analysis",
    demo: "#",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=500&h=300&fit=crop",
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
    github: "https://github.com/surabhi-pandey/swiggy-delivery-prediction",
    demo: "#",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=500&h=300&fit=crop",
    status: "Completed"
  },
  {
    id: 6,
    title: "Hybrid Movie Recommendation System",
    description: "Developed a sophisticated hybrid recommendation system combining collaborative filtering, content-based filtering, and deep learning approaches to provide personalized movie recommendations with explanation capabilities.",
    category: "Recommendation Systems",
    technologies: ["Python", "TensorFlow", "Scikit-learn", "Surprise", "TMDB API", "Flask", "Redis"],
    features: [
      "Hybrid approach combining multiple recommendation techniques",
      "Deep learning-based embedding for user and item representations",
      "Cold start problem solution for new users and movies",
      "Explainable recommendations with reasoning behind suggestions",
      "A/B testing framework for recommendation algorithm comparison"
    ],
    results: {
      accuracy: "92.1%",
      precision: "0.87",
      recall: "0.84",
      users: "10K+ served",
      movies: "50K+ in database"
    },
    github: "https://github.com/surabhi-pandey/hybrid-movie-recommender",
    demo: "#",
    image: "https://images.unsplash.com/photo-1489599500-49c1fe64ad8e?w=500&h=300&fit=crop",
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
  linkedin: "https://linkedin.com/in/surabhi-pandey",
  github: "https://github.com/surabhi-pandey",
  medium: "https://medium.com/@surabhi-pandey",
  kaggle: "https://kaggle.com/surabhi-pandey"
};