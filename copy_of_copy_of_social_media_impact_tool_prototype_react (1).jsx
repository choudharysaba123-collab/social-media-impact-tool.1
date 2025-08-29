import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from "recharts";

export default function SocialMediaImpactTool() {
  const [activeTab, setActiveTab] = useState("overview");

  // Dummy user activity data for apps
  const activityData = [
    { name: "Facebook", value: 4, contentType: "News", positivity: 40 },
    { name: "Instagram", value: 6, contentType: "Lifestyle", positivity: 55 },
    { name: "YouTube", value: 8, contentType: "Education", positivity: 70 },
    { name: "TikTok", value: 3, contentType: "Entertainment", positivity: 45 }
  ];

  // Refs for each app card (for smooth scroll)
  const appRefs = {
    Facebook: useRef(null),
    Instagram: useRef(null),
    YouTube: useRef(null),
    TikTok: useRef(null)
  };

  // Each app impact data (dummy numbers per metric)
  const perAppImpact = {
    Facebook: [
      { category: "Misinformation", value: 80 },
      { category: "Polarization", value: 75 },
      { category: "Access to Knowledge", value: 50 },
      { category: "Ethical Issues", value: 85 }
    ],
    Instagram: [
      { category: "Misinformation", value: 65 },
      { category: "Polarization", value: 60 },
      { category: "Access to Knowledge", value: 55 },
      { category: "Ethical Issues", value: 70 }
    ],
    YouTube: [
      { category: "Misinformation", value: 55 },
      { category: "Polarization", value: 50 },
      { category: "Access to Knowledge", value: 75 },
      { category: "Ethical Issues", value: 60 }
    ],
    TikTok: [
      { category: "Misinformation", value: 70 },
      { category: "Polarization", value: 65 },
      { category: "Access to Knowledge", value: 40 },
      { category: "Ethical Issues", value: 75 }
    ]
  };

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

  // Handle clicking on pie slice → go to Impacts tab + scroll
  const handlePieClick = (data) => {
    if (!data || !data.name) return;
    setActiveTab("impacts");
    setTimeout(() => {
      appRefs[data.name]?.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 400);
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-4xl font-bold mb-8 text-center text-indigo-700">
        📊 Social Media Impact Tool
      </h1>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="flex justify-center mb-8 space-x-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="impacts">Impact on User</TabsTrigger>
          <TabsTrigger value="socialImpact">Social Impact</TabsTrigger>
          <TabsTrigger value="chat">Chat Assistant</TabsTrigger>
        </TabsList>

        {/* Overview Section */}
        <TabsContent value="overview">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h2 className="text-3xl font-bold mb-6 text-blue-700">📖 Overview</h2>
            <Card className="p-6 shadow-lg rounded-2xl mb-8">
              <p className="text-gray-700 mb-6">
                This tool helps visualize how algorithms influence user experience, social behavior, and mental well-being by analyzing your activity across platforms like Facebook, Instagram, YouTube, and TikTok.
              </p>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={activityData}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    dataKey="value"
                    onClick={handlePieClick}
                  >
                    {activityData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} cursor="pointer" />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </Card>
          </motion.div>
        </TabsContent>

        {/* Impact on User Section */}
        <TabsContent value="impacts">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h2 className="text-3xl font-bold mb-6 text-green-700">👤 Impact on User Experience</h2>
            {activityData.map((app, idx) => (
              <Card key={idx} ref={appRefs[app.name]} className="p-6 shadow-lg rounded-2xl mb-8">
                <h3 className="text-2xl font-semibold mb-2">{app.name}</h3>
                <p className="text-gray-700 mb-4">
                  You spent <strong>{app.value} hrs</strong> mainly on <strong>{app.contentType}</strong> content. Positivity score: <strong>{app.positivity}%</strong>
                </p>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={[{ name: app.name, Positivity: app.positivity }]}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="Positivity" fill={app.positivity > 50 ? "#4caf50" : "#f44336"} />
                  </BarChart>
                </ResponsiveContainer>
                <p className="mt-4">
                  {app.positivity > 50 ? (
                    <span className="text-green-600">✅ Positive impact overall. Keep engaging with uplifting and educational content!</span>
                  ) : (
                    <span className="text-red-600">❌ Negative impact detected. Try reducing screen time and balancing with offline activities.</span>
                  )}
                </p>
              </Card>
            ))}
          </motion.div>
        </TabsContent>

        {/* Social Impact Section */}
        <TabsContent value="socialImpact">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h2 className="text-3xl font-bold mb-6 text-red-700">🌍 Social Impact of Algorithms</h2>
            {Object.keys(perAppImpact).map((app, idx) => (
              <Card key={idx} className="p-6 shadow-lg rounded-2xl mb-8">
                <h3 className="text-2xl font-semibold mb-4">{app}</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={perAppImpact[app]}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="category" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="value" fill="#8884d8" />
                  </BarChart>
                </ResponsiveContainer>
                <p className="mt-4 text-gray-700">
                  This graph shows how <strong>{app}</strong> impacts domains like misinformation, polarization, knowledge access, and ethical concerns.
                </p>
              </Card>
            ))}
          </motion.div>
        </TabsContent>

        {/* Chat Assistant Section */}
        <TabsContent value="chat">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h2 className="text-3xl font-bold mb-6 text-purple-700">💬 Chat Assistant</h2>
            <Card className="p-6 shadow-lg rounded-2xl mb-8">
              <p className="text-gray-700 mb-4">
                Need help understanding your results or want advice on improving your social media experience? Chat with our assistant below.
              </p>
              <div className="border rounded-xl p-4 bg-gray-100 h-64 overflow-y-auto">
                <p className="text-gray-500">[Chatbot simulation placeholder]</p>
              </div>
            </Card>
          </motion.div>
        </TabsContent>
      </Tabs>
    </div>
  );
}