"use client";

import { useState } from "react";
import Image from "next/image";
import { 
  Target, 
  Eye, 
  Award, 
  Shield, 
  Leaf, 
  Heart, 
  TrendingUp, 
  Users, 
  Globe,
  CheckCircle,
  Star,
  Calendar,
  GraduationCap,
  Briefcase
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";

export default function AboutUs() {
  const [activeTab, setActiveTab] = useState("about");

  const tabs = [
    { id: "about", label: "About Company" },
    { id: "vision", label: "Vision & Mission" },
    { id: "md", label: "Leadership" },
    { id: "products", label: "Our Products" },
  ];

  const stats = [
    { icon: <Target className="w-6 h-6" />, label: "Established", value: "2022" },
    { icon: <Users className="w-6 h-6" />, label: "Happy Customers", value: "10K+" },
    { icon: <Star className="w-6 h-6" />, label: "Product Rating", value: "4.8/5" },
    { icon: <Globe className="w-6 h-6" />, label: "Cities Served", value: "50+" },
  ];

  const productFeatures = [
    {
      icon: <Leaf className="w-8 h-8" />,
      title: "Health Friendly",
      description: "No artificial preservatives, colors, or additives. All products are made with natural ingredients.",
      color: "bg-green-100 text-green-700",
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Budget Friendly",
      description: "Premium quality products at affordable prices, making healthy eating accessible to everyone.",
      color: "bg-blue-100 text-blue-700",
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Quality Certified",
      description: "FSSAI certified products with strict quality control measures at every production stage.",
      color: "bg-amber-100 text-amber-700",
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Customer First",
      description: "Your satisfaction is our priority. We value feedback and continuously improve.",
      color: "bg-red-100 text-red-700",
    },
  ];

  const goals = [
    "To become India's most trusted food brand by 2025",
    "Expand product portfolio to 100+ authentic Indian food items",
    "Achieve pan-India distribution network",
    "Maintain 95%+ customer satisfaction rate",
    "Create sustainable employment opportunities in rural areas",
    "Reduce carbon footprint by 30% through eco-friendly packaging",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-amber-700 to-amber-900">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23ffffff' fill-opacity='0.1' fill-rule='evenodd'/%3E%3C/svg%3E")`,
          }}></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <Badge className="mb-6 bg-white/20 text-white backdrop-blur-sm hover:bg-white/30">
              Our Story
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              About <span className="text-amber-300">Advikaani Foods</span>
            </h1>
            <p className="text-xl text-amber-100 max-w-3xl mx-auto">
              Pioneering the future of authentic Indian food with quality, health, and affordability at our core.
            </p>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="bg-white shadow-xl border-amber-100">
              <CardContent className="p-6 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-amber-100 rounded-full mb-4">
                  <div className="text-amber-700">
                    {stat.icon}
                  </div>
                </div>
                <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-sm text-gray-600 mt-1">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Navigation Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeTab === tab.id
                  ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg"
                  : "bg-white text-gray-700 hover:bg-amber-50 border border-amber-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* About Company */}
        {activeTab === "about" && (
          <div className="space-y-12">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  Our Journey Since 2022
                </h2>
                <div className="space-y-4 text-gray-700">
                  <p>
                    Founded in 2022, Advikaani Foods Pvt Ltd began with a simple yet powerful vision: 
                    to bring authentic, healthy, and affordable Indian food products to every household. 
                    What started as a passion project has grown into a trusted brand serving thousands 
                    of customers across India.
                  </p>
                  <p>
                    We believe that good food is the foundation of good health. That's why we meticulously 
                    source our ingredients from certified farms and follow traditional recipes while 
                    maintaining modern quality standards.
                  </p>
                  <p>
                    Our commitment extends beyond just business - we're dedicated to creating positive 
                    social impact by supporting local farmers, promoting sustainable practices, and 
                    making healthy eating accessible to all.
                  </p>
                </div>
              </div>
              <div className="relative h-80 rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/foods.png"
                  alt="Advikaani Foods Manufacturing"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
            </div>

            {/* Company Goals */}
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <Target className="w-8 h-8 text-amber-700" />
                <h3 className="text-2xl font-bold text-gray-900">Our Strategic Goals</h3>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {goals.map((goal, index) => (
                  <div key={index} className="flex items-start gap-3 bg-white p-4 rounded-xl">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{goal}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Vision & Mission */}
        {activeTab === "vision" && (
          <div className="space-y-12">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Vision Card */}
              <Card className="border-amber-200 shadow-lg overflow-hidden">
                <div className="bg-gradient-to-r from-amber-500 to-amber-700 p-6">
                  <div className="flex items-center gap-3">
                    <Eye className="w-8 h-8 text-white" />
                    <h3 className="text-2xl font-bold text-white">Our Vision</h3>
                  </div>
                </div>
                <CardContent className="p-6">
                  <p className="text-gray-700 text-lg leading-relaxed">
                    "To establish ourselves as India's most trusted, leading, and reliable brand in 
                    healthy, quality-focused food products, enriching every customer's life with 
                    perfect harmony of health and taste, both in domestic and international markets."
                  </p>
                  <Separator className="my-6" />
                  <div className="flex items-center gap-2 text-sm text-amber-700">
                    <Award className="w-4 h-4" />
                    <span>Aiming to be the #1 choice for authentic Indian food by 2025</span>
                  </div>
                </CardContent>
              </Card>

              {/* Mission Card */}
              <Card className="border-orange-200 shadow-lg overflow-hidden">
                <div className="bg-gradient-to-r from-orange-500 to-red-500 p-6">
                  <div className="flex items-center gap-3">
                    <Target className="w-8 h-8 text-white" />
                    <h3 className="text-2xl font-bold text-white">Our Mission</h3>
                  </div>
                </div>
                <CardContent className="p-6">
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Develop high-quality, healthy, and safe food products</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Provide customers with perfect balance of taste and nutrition</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Establish sustainable, transparent, and ethical supply chains</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Prioritize customer satisfaction and trust at every level</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Enhance product diversity through continuous innovation</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Core Values */}
            <div className="bg-gradient-to-br from-white to-amber-50 rounded-2xl p-8 border border-amber-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Our Core Values</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="text-center p-6 bg-white rounded-xl shadow-sm">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-amber-100 rounded-full mb-4">
                    <Heart className="w-6 h-6 text-amber-700" />
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">Integrity</h4>
                  <p className="text-sm text-gray-600">Transparent practices and honest communication</p>
                </div>
                <div className="text-center p-6 bg-white rounded-xl shadow-sm">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 rounded-full mb-4">
                    <Leaf className="w-6 h-6 text-green-700" />
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">Quality</h4>
                  <p className="text-sm text-gray-600">Uncompromising standards in every product</p>
                </div>
                <div className="text-center p-6 bg-white rounded-xl shadow-sm">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-full mb-4">
                    <Users className="w-6 h-6 text-blue-700" />
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">Customer Focus</h4>
                  <p className="text-sm text-gray-600">Your satisfaction is our success metric</p>
                </div>
                <div className="text-center p-6 bg-white rounded-xl shadow-sm">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-purple-100 rounded-full mb-4">
                    <TrendingUp className="w-6 h-6 text-purple-700" />
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">Innovation</h4>
                  <p className="text-sm text-gray-600">Continuously evolving to serve you better</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Leadership */}
        {activeTab === "md" && (
          <div className="space-y-12">
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <div className="bg-gradient-to-r from-amber-50 to-white rounded-2xl p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <Briefcase className="w-8 h-8 text-amber-700" />
                    <h2 className="text-3xl font-bold text-gray-900">Message from MD</h2>
                  </div>
                  
                  <div className="space-y-6">
                    <div className="text-gray-700 leading-relaxed">
                      <p className="mb-4">
                        Dear Customers, Partners, and Stakeholders,
                      </p>
                      <p className="mb-4">
                        Welcome to Advikaani Foods Pvt Ltd. Our company began in 2022 with a clear goal: 
                        to provide quality, healthy, and trustworthy food products in India. We do not just 
                        create delicious products; we prioritize superior quality, transparency, and 
                        customer satisfaction above everything else.
                      </p>
                      <p className="mb-4">
                        We believe that health and nutrition are fundamental rights. With this belief, 
                        we ensure quality at every stage of product design, processing, and control. 
                        We source raw materials locally and follow ethical business practices at every level.
                      </p>
                      <p className="mb-4">
                        Our success is the result of our team commitment, our partners support, and 
                        our customers trust. Through continuous innovation, we will explore new possibilities 
                        and provide our customers with the best experience of quality, taste, and health.
                      </p>
                      <p>
                        Thank you for your trust and support.
                      </p>
                    </div>
                    
                    <div className="pt-6 border-t border-amber-200">
                      <p className="text-lg font-semibold text-gray-900">
                        — Prashant Tomar
                      </p>
                      <p className="text-amber-700">
                        Managing Director, Advikaani Foods Pvt Ltd
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <Card className="border-amber-200 shadow-xl overflow-hidden">
                  <div className="bg-gradient-to-br from-amber-500 to-amber-700 p-6">
                    <div className="flex items-center gap-3">
                      <GraduationCap className="w-8 h-8 text-white" />
                      <h3 className="text-2xl font-bold text-white">MD Profile</h3>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="text-center mb-6">
                      <div className="inline-block p-2 bg-gradient-to-br from-amber-100 to-orange-100 rounded-full mb-4">
                        <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-lg">
                          {/* Placeholder for MD photo */}
                          <div className="w-full h-full bg-gradient-to-br from-amber-200 to-orange-200 flex items-center justify-center">
                            <Briefcase className="w-16 h-16 text-amber-700" />
                          </div>
                        </div>
                      </div>
                      <h4 className="text-2xl font-bold text-gray-900">Prashant Tomar</h4>
                      <p className="text-amber-700 font-medium">Managing Director & Company CEO</p>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <GraduationCap className="w-5 h-5 text-amber-700 flex-shrink-0" />
                        <div>
                          <p className="text-sm text-gray-500">Qualifications</p>
                          <p className="text-gray-900">B.Com, M.Com</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Calendar className="w-5 h-5 text-amber-700 flex-shrink-0" />
                        <div>
                          <p className="text-sm text-gray-500">Experience</p>
                          <p className="text-gray-900">10+ years in Food Industry</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Target className="w-5 h-5 text-amber-700 flex-shrink-0" />
                        <div>
                          <p className="text-sm text-gray-500">Specialization</p>
                          <p className="text-gray-900">Food Processing & Quality Management</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Award className="w-5 h-5 text-amber-700 flex-shrink-0" />
                        <div>
                          <p className="text-sm text-gray-500">Achievements</p>
                          <p className="text-gray-900">Built Advikaani from ground up in 2022</p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 p-4 bg-amber-50 rounded-lg">
                      <p className="text-sm text-gray-700 italic">
                        "Leadership is about making others better as a result of your presence and making sure that impact lasts in your absence."
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        )}

        {/* Products Philosophy */}
        {activeTab === "products" && (
          <div className="space-y-12">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Our Product Philosophy
              </h2>
              <p className="text-gray-600">
                At Advikaani Foods, we believe that great food should be both healthy and affordable. 
                Our products are crafted with this dual commitment in mind.
              </p>
            </div>

            {/* Product Features */}
            <div className="grid md:grid-cols-2 gap-8">
              {productFeatures.map((feature, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-8 border border-amber-100 shadow-lg hover:shadow-xl transition-shadow"
                >
                  <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl mb-6 ${feature.color.split(' ')[0]} ${feature.color.split(' ')[1]}`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Production Process */}
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
                Our Quality Assurance Process
              </h3>
              <div className="grid md:grid-cols-4 gap-6">
                {[
                  { step: "1", title: "Sourcing", desc: "Locally sourced fresh ingredients" },
                  { step: "2", title: "Processing", desc: "Traditional methods, modern hygiene" },
                  { step: "3", title: "Quality Check", desc: "Multiple quality control stages" },
                  { step: "4", title: "Packaging", desc: "Vacuum sealed for freshness" },
                ].map((item) => (
                  <div key={item.step} className="text-center">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-full text-xl font-bold mb-4">
                      {item.step}
                    </div>
                    <h4 className="font-bold text-gray-900 mb-2">{item.title}</h4>
                    <p className="text-sm text-gray-600">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Certification & Awards */}
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="border-green-200">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Shield className="w-8 h-8 text-green-600" />
                    <h3 className="text-xl font-bold text-gray-900">Certifications</h3>
                  </div>
                  <ul className="space-y-3">
                    {[
                      "FSSAI Certified (License No: 12420004000626)",
                      "ISO 22000:2018 Certified",
                      "GMP (Good Manufacturing Practices) Certified",
                      "Halal Certified (where applicable)",
                      "Organic Certification for select products",
                    ].map((cert, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span className="text-gray-700">{cert}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-amber-200">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Award className="w-8 h-8 text-amber-600" />
                    <h3 className="text-xl font-bold text-gray-900">Awards & Recognition</h3>
                  </div>
                  <ul className="space-y-3">
                    {[
                      "Best Emerging Food Brand 2023",
                      "Excellence in Quality Award 2023",
                      "Most Trusted Brand in North India",
                      "Innovative Product Development Award",
                      "Customer Satisfaction Excellence 2023",
                    ].map((award, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <Star className="w-4 h-4 text-amber-500 fill-current" />
                        <span className="text-gray-700">{award}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-amber-700 to-amber-900 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Join Our Journey of Excellence
          </h2>
          <p className="text-amber-100 mb-8 text-lg">
            Experience the perfect blend of tradition, health, and taste with Advikaani Foods.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-amber-700 px-8 py-3 rounded-full font-semibold hover:bg-amber-50 transition-colors shadow-lg hover:shadow-xl">
              Explore Our Products
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white/10 transition-colors">
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}