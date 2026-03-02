import React, { useEffect, useRef, useState } from 'react'
// import hero from './assets/img/hero.png'
import hero from './assets/img/hero.webp'

import { Mail, Facebook, Instagram, Linkedin, Youtube, Stamp, Timer } from 'lucide-react';
import whypeopledont from './assets/img/whypeopledont.png'
import { AlertTriangle, Award, Calendar, Lightbulb, Check, ChevronLeft, TrendingUp,  Star, ChevronLeftIcon, ChevronRight, ChevronsRight, Clock, FileText, Globe, Users, Zap, ZapIcon, ChevronDown } from 'lucide-react'
import man from './assets/img/workman.png'
import herosection from './assets/img/image.webp'
import ifpeople from './assets/img/ifpeople.png'
import meetTheBg from './assets/img/meetThe.png'
import image123 from './assets/img/heroimage.png'
import { motion } from "motion/react"
import logo from './assets/img/Black White Elegant Personal Monogram Logo.png'
// import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

import { MdOutlineProductionQuantityLimits } from "react-icons/md";
import people from './assets/img/Frame 42.png'
import imgherosection from './assets/img/whatisexactly.png'
import left from './assets/img/left.png'
import ellipse from './assets/img/ellipse.png'
import meetTheBgMobile from './assets/img/Android Compact - 1.webp'
import right from './assets/img/right.png'
import sophie from './assets/img/sophie.png'
import adam from './assets/img/somesh.png'
import mike from './assets/img/mike.png'
import john from './assets/img/john.png'
import kathie from './assets/img/kathie.png'
import meet from './assets/img/umesh 1.png'
import imageWithBook from './assets/img/imagewithbook.webp'
import image1 from './assets/img/umeshsir1.webp'
import image2 from './assets/img/umeshsir2.webp'
import image3 from './assets/img/7.webp'
import image4 from './assets/img/8.webp'
import image5 from './assets/img/9.webp'
import image6 from './assets/img/10.webp'
import image7 from './assets/img/11.webp'

import look1 from './assets/firstrow/vaishnavi.jpg';
import look2 from './assets/firstrow/mohitsir.jpeg';
import look3 from './assets/firstrow/sakshi.jpg';
import look4 from './assets/firstrow/mam.jpg';
import look5 from './assets/secondroww/rohit.JPG';
import look6 from './assets/secondroww/saish.jpg';
// // Import remaining 6 images
import look7 from './assets/secondroww/rutuja.jpg';
import look8 from './assets/secondroww/WhatsApp Image 2026-01-13 at 5.06.02 PM.jpeg';
import look9 from './assets/secondroww/tejas.jpeg';
import look10 from './assets/thirdrow/rashmimam.jpg';
import look11 from './assets/thirdrow/sagar.jpeg';
import look12 from './assets/thirdrow/asshish.jpg';



import { useNavigate } from 'react-router-dom';
// import { useState } from 'react'
export default function LandingPage() {
  const [x, setX] = useState(0)
    const [y, setY] = useState(0)
    const [rotate, setRotate] = useState(0)
    const [currentIndex, setCurrentIndex] = useState(0);

    const points = [
  "You have <strong>skills</strong>.",
  "You have <strong>experience</strong>.",
  "You have <strong>ideas</strong> that actually work."
];
  
  const perfectFor = [
    "<strong>Founders</strong> building their personal brand",
    "<strong>Creators</strong> wanting real influence",
    "<strong>Professionals</strong> seeking career growth",
    "<strong>Serious thinkers</strong> ready to be heard"
  ];

  const notFor = [
    "<strong>Shortcut seekers</strong> looking for hacks",
    "<strong>Lazy consumers</strong> expecting magic",
    "<strong>Trend chasers</strong> without substance",
    "People who don't value <strong>communication</strong>"
  ];
  const problems = [
    {
      text: "People ",
      bold: "scroll past",
      rest: " your content"
    },
    {
      text: "Clients don't fully ",
      bold: "understand your value",
      rest: ""
    },
    {
      text: "Meetings end with ",
      bold: "\"We'll think about it\"",
      rest: ""
    },
    {
      text: "Others - less capable - ",
      bold: "get more visibility",
      rest: ""
    },
    {
      text: "You feel like you're always explaining, ",
      bold: "never commanding",
      rest: ""
    }
  ];
  const changes = [
    { text: "Make people listen in first 10 seconds" },
    { text: "Turn attention into trust" },
    { text: "Structure ideas to feel important" },
    { text: "Design messages that stick in memory" },
    { text: "Communicate authority without saying it" },
    { text: "Command respect in every interaction" }
  ];
   const imagess = [
    { id: 1, url: look1, alt: 'Mountain landscape' },
    { id: 2, url: look2, alt: 'Desert sunset' },
    { id: 3, url: look3, alt: 'Forest path' },
    { id: 4, url: look4, alt: 'Green hills' },
    { id: 5, url: look5, alt: 'Ocean waves' },
    { id: 6, url: look6, alt: 'Snowy mountains' },
    { id: 7, url: look7, alt: 'Autumn lake' },
    { id: 8, url: look8, alt: 'Misty valley' },
    { id: 9, url: look9, alt: 'Wildflowers' },
    { id: 10, url: look12, alt: 'Canyon view' },
    { id: 11, url: look11, alt: 'Beach sunset' },
    { id: 12, url: look10, alt: 'Rocky shore' }
  ];
  const features = [
    "Lifetime access",
    "All future updates",
    "Practical frameworks",
    "Instant download"
  ];
  const NewspaperIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g clipPath="url(#clip0_123_138)">
      <path d="M12.4987 14.998H8.33246" stroke="#0451FF" strokeWidth="2.08312" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M14.9984 11.665H8.33246" stroke="#0451FF" strokeWidth="2.08312" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M3.333 18.331H16.665C17.1069 18.331 17.5308 18.1554 17.8433 17.8429C18.1559 17.5303 18.3315 17.1065 18.3315 16.6645V3.33251C18.3315 2.89053 18.1559 2.46665 17.8433 2.15412C17.5308 1.84159 17.1069 1.66602 16.665 1.66602H6.66599C6.22401 1.66602 5.80013 1.84159 5.4876 2.15412C5.17507 2.46665 4.99949 2.89053 4.99949 3.33251V16.6645C4.99949 17.1065 4.82392 17.5303 4.51139 17.8429C4.19886 18.1554 3.77498 18.331 3.333 18.331ZM3.333 18.331C2.89102 18.331 2.46714 18.1554 2.15461 17.8429C1.84208 17.5303 1.6665 17.1065 1.6665 16.6645V9.16524C1.6665 8.72326 1.84208 8.29938 2.15461 7.98685C2.46714 7.67432 2.89102 7.49875 3.333 7.49875H4.99949" stroke="#0451FF" strokeWidth="2.08312" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M14.1652 4.99902H9.16571C8.70552 4.99902 8.33246 5.37208 8.33246 5.83227V7.49877C8.33246 7.95896 8.70552 8.33201 9.16571 8.33201H14.1652C14.6254 8.33201 14.9984 7.95896 14.9984 7.49877V5.83227C14.9984 5.37208 14.6254 4.99902 14.1652 4.99902Z" stroke="#0451FF" strokeWidth="2.08312" strokeLinecap="round" strokeLinejoin="round"/>
    </g>
    <defs>
      <clipPath id="clip0_123_138">
        <rect width="19.9979" height="19.9979" fill="white"/>
      </clipPath>
    </defs>
  </svg>
);
  const [isVisible, setIsVisible] = useState(false);
useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);
    const sectionRef = useRef(null);

const cardsRef = useRef([]);
useEffect(() => {
    gsap.from(cardsRef.current, {
      y: 60,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
      stagger: 0.15, // Cards appear one after another
    });
  }, []);

  const chapters = [
    {
      number: 1,
      title: "How Human Attention Really Works",
      description: "Understand the psychology, brain filters, and emotional triggers that decide what people notice or ignore."
    },
    {
      number: 2,
      title: "The Art of Clear, Magnetic Communication",
      description: "Learn how to express ideas in a way that instantly clicks, connects, and creates curiosity."
    },
    {
      number: 3,
      title: "Storytelling Frameworks That Make You Unforgettable",
      description: "Use simple narrative structures to make your message stick in people's minds."
    },
    {
      number: 4,
      title: "Presence & Delivery Techniques That Command Respect",
      description: "Develop the confidence, tone, and energy that naturally draw people toward you."
    },
    {
      number: 5,
      title: "Ethical Influence Principles for the Digital Age",
      description: "Guide emotions and decisions without manipulation, pressure, or tricks."
    },
    {
      number: 6,
      title: "A Complete System to Capture, Shape & Sustain Attention",
      description: "Organizations to improve their performance. Organizations may draw upon the services."
    }
  ];

  const images = [
    image1,
    image2,
    image3,
image4,
image5,
image6,
image7  ];

 
// const imagess = [
//     look1, look2, look3, look4, look5, look6,
//     look7, look8, look9, look10, look11, look12
//   ];

//   // Split into three rows of 4 images each
//   const row1 = imagess.slice(0, 4);
//   const row2 = imagess.slice(4, 8);
//   const row3 = imagess.slice(8, 12);
 const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "Is it practical or theoretical?",
      answer: "This book is highly practical. While it's grounded in psychological principles, every concept is immediately applicable. You'll get frameworks, techniques, and real-world examples that you can use in conversations, presentations, and content creation right away."
    },
    {
      question: "Do I need any prior communication or psychology knowledge?",
      answer: "Not at all! This book is designed for everyone, regardless of background. We explain concepts in simple, clear language with relatable examples. Whether you're a beginner or have some experience, you'll find valuable insights you can apply immediately."
    },
   
    {
      question: "How will this book help me in real life?",
      answer: "You'll learn to make people stop scrolling past your content, keep audiences engaged in meetings and presentations, communicate your value clearly so clients understand immediately, and stand out in crowded spaces by commanding attention naturally. These skills work in business, social media, relationships, and any situation where you need to be heard."
    },
    {
      question: "Can this book help me in business and content creation?",
      answer: "Absolutely! The principles in this book are especially powerful for content creators, marketers, entrepreneurs, and business professionals. You'll learn how to create hooks that stop the scroll, structure content that keeps people engaged, communicate offers that convert, and build authority that makes people take action."
    },
    {
      question: "Who is Umesh Khivasara?",
      answer: "Umesh Khivasara is a communication expert and psychologist who has spent years studying the hidden psychology of why people pay attention. He's helped thousands of professionals, entrepreneurs, and content creators transform their ability to capture and hold attention in any situation."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };
  const testimonials = [
    {
      id: 1,
      rating: 5,
      text: "This book made me realise why my content wasn’t getting attention earlier. The storytelling and psychology concepts are simple yet powerful. I now think before I speak or post.",
      name: "Neha Patil",
      title: "Content Creator & Marketer, Pune",
      image: sophie
    },
    {
      id: 2,
      rating: 5,
      text: "Attention Engineering changed how I present ideas to my team and customers. The ethical approach really stood out for me. It’s not manipulation — it’s clarity.",
      name: "Amit Verma",
      title: "Sales Manager, Delhi NCR",
      image: adam
    },
    {
      id: 3,
      rating: 5,
      text: "As a student, I always struggled to express my thoughts clearly. This book gave me confidence and structure. My presentations and interviews have improved a lot.",
      name: "Sagar Sonar",
      title: "MBA Student, Mumbai",
      image: john
    },
    {
      id: 4,
      rating: 5,
      text: "The biggest takeaway for me was understanding how attention works in conversations and meetings. Very well written, easy to understand, and extremely useful in real life.",
      name: "Kunal Mehta",
      title: "Business Consultant, Ahmedabad",
      image: mike
    },
    {
      id: 5,
      rating: 5,
      text: "This book helped me communicate better with my team. I’ve become more clear, calm, and impactful while speaking. Highly recommended for leaders and managers.",
      name: "Priya Nair",
      title: "HR & Team Lead, Kochi",
      image: kathie
    }
  ];

  const nextSlide = () => {
    if (currentIndex < testimonials.length - 2) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const getVisibleTestimonials = () => {
    return testimonials.slice(currentIndex, currentIndex + 2);
  };

  return (
    
    <>
     <style>{`
     
        @keyframes steelShine {
          0% {
            left: -100%;
          }
          100% {
            left: 200%;
          }
        }

        .steel-btn {
          position: relative;
          overflow: hidden;
        }

        .steel-btn::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 50%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(0,77,255,0.2);
            transparent
          );
          animation: steelShine 9s ease-in-out infinite;
          pointer-events: none;
          z-index: 1;
        }

        .steel-text {
          position: relative;
          z-index: 2;
        }
      
     .spinner {
 width: 44px;
 height: 44px;
 animation: spinner-y0fdc1 2s infinite ease;
 transform-style: preserve-3d;
}

.spinner > div {
 background-color: rgba(0,77,255,0.2);
 height: 100%;
 position: absolute;
 width: 100%;
 border: 2px solid #004dff;
}

.spinner div:nth-of-type(1) {
 transform: translateZ(-22px) rotateY(180deg);
}

.spinner div:nth-of-type(2) {
 transform: rotateY(-270deg) translateX(50%);
 transform-origin: top right;
}

.spinner div:nth-of-type(3) {
 transform: rotateY(270deg) translateX(-50%);
 transform-origin: center left;
}

.spinner div:nth-of-type(4) {
 transform: rotateX(90deg) translateY(-50%);
 transform-origin: top center;
}

.spinner div:nth-of-type(5) {
 transform: rotateX(-90deg) translateY(50%);
 transform-origin: bottom center;
}

.spinner div:nth-of-type(6) {
 transform: translateZ(22px);
}

@keyframes spinner-y0fdc1 {
 0% {
  transform: rotate(45deg) rotateX(-25deg) rotateY(25deg);
 }

 50% {
  transform: rotate(45deg) rotateX(-385deg) rotateY(25deg);
 }

 100% {
  transform: rotate(45deg) rotateX(-385deg) rotateY(385deg);
 }
}
      .marquee {
          --marquee-duration: 25s;
        }

        .marquee-track {
          display: inline-flex;
          align-items: center;
          gap: 0;
          animation: marquee var(--marquee-duration) linear infinite;
        }

        .marquee-item {
          padding-right: 1rem;
        }

        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .marquee-track:hover {
          animation-play-state: paused;
        }
        .font-ibmplex {
          font-family: 'IBM Plex Serif', serif;
        }
        .gallery-slide-left {
          animation: slideLeft 20s linear infinite;
        }
        @keyframes wiggle {
          0%, 100% { transform: translateX(0px); }
          50% { transform: translateX(8px); }
        }
        .animate-wiggle {
          animation: wiggle 1s ease-in-out infinite;
        }
           .spinner {
          width: 44px;
          height: 44px;
          animation: spinner-y0fdc1 2s infinite ease;
          transform-style: preserve-3d;
        }
        .spinner > div {
          background-color: rgba(0,77,255,0.2);
          height: 100%;
          position: absolute;
          width: 100%;
          border: 2px solid #FFDD00;
        }
        .spinner div:nth-of-type(1) {
          transform: translateZ(-22px) rotateY(180deg);
        }
        .spinner div:nth-of-type(2) {
          transform: rotateY(-270deg) translateX(50%);
          transform-origin: top right;
        }
        .spinner div:nth-of-type(3) {
          transform: rotateY(270deg) translateX(-50%);
          transform-origin: center left;
        }
        .spinner div:nth-of-type(4) {
          transform: rotateX(90deg) translateY(-50%);
          transform-origin: top center;
        }
        .spinner div:nth-of-type(5) {
          transform: rotateX(-90deg) translateY(50%);
          transform-origin: bottom center;
        }
        .spinner div:nth-of-type(6) {
          transform: translateZ(22px);
        }
        @keyframes spinner-y0fdc1 {
          0% {
            transform: rotate(45deg) rotateX(-25deg) rotateY(25deg);
          }
          50% {
            transform: rotate(45deg) rotateX(-385deg) rotateY(25deg);
          }
          100% {
            transform: rotate(45deg) rotateX(-385deg) rotateY(385deg);
          }
        }
 @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        .animate-spin-slow {
          animation: spin-slow 3s linear infinite;
        }
        .steel-btn {
          position: relative;
          overflow: hidden;
        }

        .steel-btn::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 50%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.4),
            transparent
          );
          animation: steelShine 9s ease-in-out infinite;
          pointer-events: none;
          z-index: 1;
        }

        .steel-text {
          position: relative;
          z-index: 2;
        }

        @keyframes steelShine {
          0% {
            left: -100%;
          }
          100% {
            left: 200%;
          }
        }

        @keyframes heartbeat {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }

       

       
            @keyframes pulse-glow {
          0%, 100% { 
            opacity: 1;
            transform: scale(1);
            filter: drop-shadow(0 0 8px #FFDD00);
          }
          50% { 
            opacity: 0.6;
            transform: scale(1.2);
            filter: drop-shadow(0 0 16px #FFDD00);
          }
        }
           @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }

        .animate-pulse-glow {
          animation: pulse-glow 2s ease-in-out infinite;
        }
          
          
      `}</style>
    <div>
      

<div className="w-full overflow-hidden bg-[#FFDD00] h-11 flex items-center">
  <div className="marquee relative w-full">
    <div className="marquee-track inline-flex whitespace-nowrap">
      {Array.from({ length: 3 }).map((_, loopIndex) => (
        <React.Fragment key={loopIndex}>
          {/* Message 1 */}
          <span className="marquee-item inline-flex items-center text-blue-800 mx-6  font-medium hover:-translate-y-0.5 transition-transform">
            <Clock className="w-5 h-5 mr-2" style={{ animation: "heartbeat 1.5s ease-in-out infinite" }} />
            <span className="font-semibold">Limited Time Offer - Only ₹99</span>
          </span>

          {/* Separator */}
          {/* <span className="text-blue-800 mx-4">•</span> */}

          {/* Message 2 */}
          <span className="marquee-item inline-flex items-center text-blue-800 mx-6 font-medium hover:-translate-y-0.5 transition-transform">
            📚 <span className="ml-2 font-semibold">Master Attention Engineering Today</span>
          </span>

          {/* Separator */}
          {/* <span className="text-blue-800 mx-4">•</span> */}

          {/* Message 3 */}
          <span className="marquee-item inline-flex items-center text-blue-800 mx-6 font-medium hover:-translate-y-0.5 transition-transform">
            ⭐ <span className="ml-2 font-semibold">5,000+ Readers • 4.5 Rating</span>
          </span>

          {/* Separator */}
          {/* <span className="text-blue-800 mx-4">•</span> */}

          {/* Message 4 */}
          <span className="marquee-item inline-flex items-center text-blue-800 mx-6 font-medium hover:-translate-y-0.5 transition-transform">
            🎯 <span className="ml-2 font-semibold">Make People Listen & Trust You</span>
          </span>

          {/* Separator */}
          {/* <span className="text-blue-800 mx-4">•</span> */}

          {/* Message 5 */}
          <span className="marquee-item inline-flex items-center text-blue-800 mx-6 font-medium hover:-translate-y-0.5 transition-transform">
            🏆 <span className="ml-2 font-semibold">Bestseller 2025</span>
          </span>

          {/* Separator */}
          {/* <span className="text-blue-800 mx-4">•</span> */}

          {/* Message 6 */}
          <span className="marquee-item inline-flex items-center text-blue-800 mx-6 font-medium hover:-translate-y-0.5 transition-transform">
            ⚡ <span className="ml-2 font-semibold">Instant Digital Access</span>
          </span>

          {/* Separator */}
          {/* <span className="text-blue-800 mx-4">•</span> */}

          {/* Message 7 */}
          <span className="marquee-item inline-flex items-center text-blue-800 mx-6 font-medium hover:-translate-y-0.5 transition-transform">
            💡 <span className="ml-2 font-semibold">Designed for Indian Attention Economy</span>
          </span>

          {/* Separator */}
          {/* <span className="text-blue-800 mx-4">•</span> */}

          {/* Message 8 */}
          <span className="marquee-item inline-flex items-center text-blue-800 mx-6 font-medium hover:-translate-y-0.5 transition-transform">
            🎉 <span className="ml-2 font-semibold">Get Your Copy Now</span>
          </span>
          

          {/* Separator */}
          {/* <span className="text-blue-800 mx-4">•</span> */}

          {/* Message 9 */}
          <span className="marquee-item inline-flex items-center text-blue-800 mx-6 font-medium hover:-translate-y-0.5 transition-transform">
            ✅ <span className="ml-2 font-semibold">100% Secure Payment</span>
          </span>

          {/* Separator */}
          {/* <span className="text-blue-800 mx-4">•</span> */}

          {/* Message 10 */}
          <span className="marquee-item inline-flex items-center text-blue-800 mx-6 font-medium hover:-translate-y-0.5 transition-transform">
            📖 <span className="ml-2 font-semibold">Lifetime Access</span>
          </span>

          {/* Separator */}
          {/* <span className="text-blue-800 mx-4">•</span> */}
        </React.Fragment>
      ))}
    </div>
  </div>
</div>

   
      <section className="hero-section relative w-full bg-gradient-to-b from-[#0451FF] to-[#001A3D] py-10 px-4 text-center overflow-hidden">
        
        {/* Spinner - Top Left */}
       

        {/* Spinner - Bottom Left */}
        {/* Lightning Bolt - Bottom Left */}
<svg 
  xmlns="http://www.w3.org/2000/svg" 
  width="24" 
  height="24" 
  viewBox="0 0 24 24" 
  fill="#FFDD00" 
  stroke="#FFDD00" 
  strokeWidth="2" 
  strokeLinecap="round" 
  strokeLinejoin="round" 
  className="absolute top-85 left-10 sm:bottom-40 sm:left-8 lg:bottom-20 xl:left-50 lg:left-120 z-20 animate-spin-slow"
>
  <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"></path>
</svg>

{/* Sparkle - Top Right */}
<svg 
  xmlns="http://www.w3.org/2000/svg" 
  width="24" 
  height="24" 
  viewBox="0 0 24 24" 
  fill="none" 
  stroke="#FFDD00" 
  strokeWidth="2" 
  strokeLinecap="round" 
  strokeLinejoin="round" 
  className="absolute top-20 right-1 sm:top-24 sm:right-8 lg:top-32 lg:right-8 z-20 animate-pulse-glow"
>
  <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"></path>
  <path d="M20 3v4"></path>
  <path d="M22 5h-4"></path>
  <path d="M4 17v2"></path>
  <path d="M5 18H3"></path>
</svg>

{/* Star - Bottom Right */}
<svg 
  xmlns="http://www.w3.org/2000/svg" 
  width="18" 
  height="18" 
  viewBox="0 0 24 24" 
  fill="rgba(255, 221, 0, 0.6)" 
  stroke="rgba(255, 221, 0, 0.6)" 
  strokeWidth="2" 
  strokeLinecap="round" 
  strokeLinejoin="round" 
  className="absolute top-120 right-4 lg:right-20 lg:top-65 sm:bottom-60 sm:right-8 md:bottom-74 md:right-32 z-20 animate-float"
  style={{animationDelay: '1500ms'}}
>
  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path>
</svg>

{/* Sparkle - Bottom Left */}
<svg 
  xmlns="http://www.w3.org/2000/svg" 
  width="24" 
  height="24" 
  viewBox="0 0 24 24" 
  fill="none" 
  stroke="#FFDD00" 
  strokeWidth="2" 
  strokeLinecap="round" 
  strokeLinejoin="round" 
  className="absolute bottom-20 left-4 sm:bottom-24 sm:left-8 lg:bottom-32 lg:left-20 z-20 animate-pulse-glow"
>
  <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"></path>
  <path d="M20 3v4"></path>
  <path d="M22 5h-4"></path>
  <path d="M4 17v2"></path>
  <path d="M5 18H3"></path>
</svg>
<svg 
  xmlns="http://www.w3.org/2000/svg" 
  width="24" 
  height="24" 
  viewBox="0 0 24 24" 
  fill="#FFDD00" 
  stroke="#FFDD00" 
  strokeWidth="2" 
  strokeLinecap="round" 
  strokeLinejoin="round" 
  className="absolute top-85 left-10 sm:bottom-40 sm:left-8 lg:bottom-20 xl:left-50 lg:left-120 z-20 animate-spin-slow"
>
  <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"></path>
</svg>

        {/* grid */}
        <div className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,rgba(255,255,255,0.15)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.15)_1px,transparent_1px)] bg-[size:40px_40px]" />

        {/* HERO */}
        <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center gap-6">

          {/* Badge */}
          <div className="inline-flex -mt-5 items-center rounded-full bg-[#FFDD00] px-6 py-1.75 shadow-md">
            <span className="text-sm font-semibold text-blue-700" style={{ animation: "heartbeat 4s ease-in-out infinite" }}> 
              📚 Limited Time Offer - Only ₹99
            </span>
          </div>

          {/* Headline */}
          <div className="w-full md:w-full lg:w-[1282px] h-auto lg:h-[120px] -mt-5">
            {/* First heading - slides down first */}
            <motion.h1 
              className="text-white font-bold leading-tight text-2xl sm:text-2xl lg:text-4xl xl:text-[42px]" 
              style={{lineHeight: '45px'}}
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              PEOPLE DON&apos;T
              <span className="relative inline-block mx-2">
                <span className="relative z-10 px-1 text-[#FFDD00] font-bold">IGNORE</span>
              </span>
              YOU.
            </motion.h1>

            {/* Second heading - slides down with delay */}
            <motion.h1 
              className="relative font-bold leading-tight text-white text-2xl sm:text-2xl lg:text-4xl xl:text-[42px] inline-block"
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            >
              THEY
              <span className="relative inline-block">
                <span className="absolute inset-0 mx-1 mt-1 bg-[#FFDD00] rounded-md"></span>
                <span className="relative px-2 text-blue-600 font-bold">
                  JUST DON&apos;T FIND YOU
                </span>
              </span>
              <span className="relative">
                <span className="relative px-1 underline decoration-[#FFDD00] text-white font-bold">
                  IMPORTANT ENOUGH
                </span>
              </span>
            </motion.h1>
          </div>

          {/* Subtext */}
          <motion.p 
            className="max-w-3xl text-[12px] sm:text-base md:text-[16px] text-blue-100 leading-relaxed sm:mt-0 md:mt-2 lg:-mt-9" 
            style={{lineHeight: '21px'}}
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
          >          
            Attention Engineering is a practical system that teaches you how to make
            people listen, trust, and take you seriously in business, content,
            meetings, and life.
          </motion.p>
        </div>

        {/* Spinner - Middle Center (below subtext) */}
        

        {/* CONTENT GRID */}
        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center mt-24 sm: mt-0">

          {/* LEFT IMAGE */}
          <div className="relative flex justify-center sm:mt-0 md:-mt-15 md:mb-5 lg:-mt-31 xl:-mt-47   sm: -mt-37">
            <motion.img
              loading="lazy"
              src={image123}
              alt="Attention Engineering Book"
              className="w-full lg:mt-2 xl:-mt-2 max-w-[1400px] lg:h-[555px] xl:h-[655px] md:max-w-[1500px] lg:max-w-[1100px] xl:max-w-[1600px] md:-mt-40 drop-shadow-2xl sm:-mt-15"
              initial={{ x: -200, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ 
                duration: 1.5,
                ease: "easeOut"
              }}
            />
          </div>

          <div className="text-white w-full max-w-xl md:max-w-lg mx-auto lg:mx-0  lg:mt-0 sm:-mt-25">

            {/* Cards - staggered animation from right */}
            <div className="grid grid-cols-2 sm:grid-cols-2 gap-8 w-full -mt-10 md:-mt-5 xl:-mt-35">
              {[
                { icon: <FileText className="text-[#1F3C88]" />, label: "Format", value: "Digital PDF" },
                { icon: <Clock className="text-[#1F3C88]" />, label: "Reading Time", value: "2–3 Hours" },
                { icon: <Calendar className="text-[#1F3C88]" />, label: "Access", value: "Lifetime" },
                { icon: <Globe className="text-[#1F3C88]" />, label: "Language", value: "English" },
              ].map((item, index) => (
                <motion.div 
                  key={item.label} 
                  className="rounded-2xl border sm:-mt-5 sm:items-center border-white/20 bg-white/5 px-6 py-1.5"
                  initial={{ x: 100, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ 
                    duration: 0.5, 
                    delay: index * 0.1,
                    ease: "easeOut" 
                  }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-11 h-11 rounded-xl bg-[#FFDD00] flex items-center justify-center">
                      {item.icon}
                    </div>
                    <p className="text-blue-200 text-sm">{item.label}</p>
                  </div>
                  <p className="text-xl font-semibold text-start -mt-2">{item.value}</p>
                </motion.div>
              ))}
            </div>

            {/* CTA Button */}
            <motion.button 
              onClick={() => (window.location.href = "/books/ae/checkout")} 
              style={{animation: 'shineMove 9s'}}
              className="steel-btn xl:mt-6 mt-5 w-full max-w-full cursor-pointer flex items-center justify-center h-[60px] rounded-2xl bg-white py-2 px-4 text-[18px] sm:text-[20px] md:text-[22px] lg:text-[24px] font-bold text-[#0451FF] shadow-lg transition-all duration-300 hover:scale-[1.02] hover:brightness-95 active:scale-[0.98]"
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4, ease: "easeOut" }}
            >
              <span className="steel-text"><span className="inline-block animate-wiggle">👉</span> Get Instant Access — Just ₹99</span>
            </motion.button>

            {/* One-time payment text */}
            <motion.p 
              className="xl:mt-4 mt-2 text-center text-[16px] sm:text-[18px] text-[#FFFFFF6B]"
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6, ease: "easeOut" }}
            >
              One-time payment • Instant download
            </motion.p>

            {/* Secure Payment Badge */}
            <motion.div 
              className="xl:mt-6 mt-4 flex mx-auto justify-center items-center gap-4 rounded-2xl bg-[#F0FDF40D] px-6 py-2 border-l-4 border-[#FFDD00]"
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6, ease: "easeOut" }}
            >
              <div className="w-10 h-10 rounded-full bg-[#00C950] flex items-center justify-center text-white">
                ✓
              </div>
              <div>
                <p className="font-semibold text-[#FFDD00]">100% Secure Payment</p>
                <p className="text-sm text-white">
                  Designed for the Indian attention economy
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* STATS */}
        <div className="xl:-mt-12 mt-4 flex flex-col lg:flex-row items-center justify-center gap-4 text-white">
          <div className="flex items-center gap-2 text-[18px]">
            <Award className="w-5 h-5 text-[#FFDD00]" /> Bestseller 2025
          </div>

          <span className="hidden lg:block h-6 w-px bg-white/60" />

          <div className="flex items-center gap-2 text-[18px]">
            <Users className="w-5 h-5 text-[#FFDD00]" /> 5,000+ Readers
          </div>

          <span className="hidden lg:block h-6 w-px bg-white/60" />

          <div className="flex items-center gap-2 text-[18px]">
            <span className="text-[#FFDD00]">★</span> 4.5 Reviews
          </div>
        </div>

      </section>
    

   <section>
  <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 py-12">
    {/* Header */}
    <div className="text-center mb-8">
      <p className="text-gray-700 text-sm font-medium mb-2 tracking-wide">
        READ THIS CAREFULLY
      </p>
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
        <span className="text-[#0451FF]">THIS IS PROBABLY YOU</span>
      </h2>
      <div className="w-24 sm:w-32 h-1 bg-[#FFDD00] mx-auto mt-3" />
    </div>

    {/* Points */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-12 
      w-full lg:w-[1000px] mx-auto">
      { points.map((point, index) => (
        
        <div
          key={index}
          className="flex items-center gap-3 p-4 bg-white border border-gray-200 rounded-lg"
        >
          <div className="w-6 h-6 bg-[#0451FF] rounded-full flex items-center justify-center">
            <Check className="w-4 h-4 text-white" strokeWidth={3} />
          </div>
                      <p className="text-gray-800 text-sm sm:text-base font-semibold" dangerouslySetInnerHTML={{ __html: point }} />

        </div>
      ))}
    </div>

    <h1 className="text-[#001A3D] font-bold text-xl sm:text-2xl mt-10 text-center">
      But ...
    </h1>

    {/* Red Box */}
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-8">
    


<div className="bg-[#FF04040D] border-2 border-[#FF0000] rounded-2xl p-6 sm:p-8 md:p-10">
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
    
    {/* Problems list - slides from left when in view */}
    <motion.div 
      className="space-y-4"
      initial={{ x: -100, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {problems.map((problem, index) => (
        <motion.div 
          key={index} 
          className="flex items-start gap-3"
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ 
            duration: 0.5, 
            delay: 0.2 + (index * 0.1),
            ease: "easeOut" 
          }}
        >
          <div className="w-2 h-2 bg-[#0451FF] rounded-full mt-2" />
          <p className="text-gray-800 text-sm sm:text-base md:text-lg">
            {problem.text}
            <span className="font-semibold">{problem.bold}</span>
            {problem.rest}
          </p>
        </motion.div>
      ))}
    </motion.div>

    {/* Image - slides from left when in view */}
    <motion.div 
      className="flex justify-center order-first lg:order-last"
      initial={{ x: -100, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
    >
      <img 
        loading="lazy"
        src={man}
        className="rounded-xl shadow-lg w-full max-w-xs sm:max-w-sm md:max-w-md object-cover"
      />
    </motion.div>
    
  </div>
</div>

      {/* SVG Heading */}
      <h2 className="flex flex-wrap items-center justify-center gap-2 
        text-center text-[18px] sm:text-[20px] md:text-[22px] lg:text-2xl 
        font-semibold mt-8">
        <svg width="32" height="32" viewBox="0 0 32 32" className="flex-shrink-0">
          {/* SVG paths unchanged */}
        </svg>
        <span>
          This Is Because Attention Follows Rules{" "}
          <span className="text-[#0451FF]">You Were Never Taught.</span>
        </span>
      </h2>

      {/* CTA */}
      <button onClick={() =>
                  (window.location.href = "/books/ae/checkout")
                } className="mt-8 flex cursor-pointer mx-auto justify-center text-center
        w-full sm:w-[360px] md:w-[420px] lg:w-[491px]
        h-[60px] md:h-[70px]
        rounded-2xl bg-[#0451FF] items-center
        text-[16px] md:text-[22px] lg:text-[24px]
        font-bold text-white shadow-lg hover:scale-[1.02] transition">
        <span className="inline-block animate-wiggle mr-2">👉</span> Get Instant Access — Just ₹99
      </button>
    </div>
  </div>
</section>

{/* NEXT SECTION */}
<section className="w-full -mt-5 bg-[#0451FF0D]">
  <div className="text-center py-9 sm:py-12 px-4">
    <p className="text-gray-700 text-[20px] sm:text-[24px] font-bold">
      HERE’S
    </p>
    <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold">
      <span className="text-[#0451FF]">THE UNCOMFORTABLE TRUTH</span>
    </h2>
    <div className="w-20 sm:w-24 md:w-28 h-1 bg-[#FFDD00] mx-auto mt-3" />
  </div>

  <h2 className="text-center 
    text-[18px] sm:text-[22px] md:text-[26px] lg:text-[32px]
    w-full lg:w-[825px] mx-auto font-medium px-4 ">
    The world doesn’t reward the Best work. It rewards the{" "}
    <span className="text-[#0451FF] bg-[#FFDD00] px-2">Best communicated work.</span>
  </h2>

  {/* Diagram Section */}
 <div className="w-full  py-8 px-4 sm:px-6 lg:px-8">
      <div className="w-full   py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-center">
          
          {/* Full width responsive image */}
        <div className="w-[120%] sm:w-full max-w-8xl mx-auto">
  <img
    loading="lazy"
    src={whypeopledont}
    alt="If people don't"
    className="w-full scale-[1.22] sm:scale-100 h-auto object-contain"
  />
</div>


        </div>
      </div>
    </div>


    {/* Quote */}
    <div className="w-full max-w-6xl mx-auto p-4 sm:p-4 md:p-8">
  <img 
    src={people} 
    alt="People don't respond to the best ideas. They respond to ideas presented with authority." 
    className="w-full lg:w-7xl sm:w-5xl  h-auto  object-contain"
  />

      <button onClick={() =>
                  (window.location.href = "/books/ae/checkout")
                } className="mt-8 flex mx-auto justify-center items-center
        w-full sm:w-[360px] md:w-[420px] lg:w-[491px]
        h-[56px] sm:h-[60px] md:h-[70px]
        rounded-2xl bg-[#0451FF] cursor-pointer 
        text-[16px] sm:text-[18px] md:text-[22px] lg:text-[24px]
        font-bold text-white shadow-lg hover:scale-[1.02] transition">
        <span className="inline-block animate-wiggle mr-2">👉</span> Get Instant Access — Just ₹99
      </button>
    </div>
  </div>
</section>

{/* ====================== ABOUT THE BOOK ====================== */}




    <section>
      <div className="w-full max-w-7xl mx-auto 
        p-4 sm:p-6 md:p-8">

        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-12">

          {/* Left - Image */}
         <div className="w-full lg:w-auto flex justify-center -mt-5">
  <motion.img 
    loading="lazy"
    src={herosection}
    alt="Attention Engineering Book"
    className="w-full 
      max-w-[300px] sm:max-w-[360px] md:max-w-[620px] 
      lg:h-[660px] lg:w-[860px]  
      rounded-lg md:-mt-10"
    initial={{ x: -100, opacity: 0 }}
    whileInView={{ x: 0, opacity: 1 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: 1.4, ease: "easeOut" }}
  />
</div>

          {/* Right - Content */}
          <div className="w-full lg:w-1/2 lg:-ml-15">

           <motion.div 
  initial={{ x: -100, opacity: 0 }}
  whileInView={{ x: 0, opacity: 1 }}
  viewport={{ once: true, amount: 0.3 }}
  transition={{ 
    duration: 1.3, 
    ease: "easeOut" 
  }} 
  className="w-full text-center lg:text-left"
>
  <h3 className="text-[24px] sm:text-[28px] lg:text-[32px] font-semibold text-[#001A3D] mb-0.2">
    ABOUT
  </h3>
  <h2 className="text-3xl sm:text-4xl font-bold text-[#0451FF]">
    THE BOOK
  </h2>

  <p className="text-[#444444] 
    text-[16px] sm:text-[18px] xl:w-[600px] 
    leading-relaxed text-justify mb-8 mt-6" style={{lineHeight: '28px'}}>
    Attention Engineering is a practical, ethical system that helps you capture and hold people's focus using psychology, storytelling, and clear communication so your ideas stand out and create real impact in a noisy world.
  </p>
</motion.div>

{/* Features */}
<div className="grid grid-cols-1 sm:grid-cols-2 gap-15 w-full">
  {[ 
    {
      id: 1,
      title: "Understand How Attention Works",
      desc: "Learn the real psychology behind why people notice certain things and ignore others."
    },
    {
      id: 2,
      title: "Communicate With Clarity & Impact",
      desc: "Use simple frameworks to make your ideas easy to understand and impossible to forget."
    },
    {
      id: 3,
      title: "Stand Out in a Noisy World",
      desc: "Discover tools that help your message rise above digital overload and competition."
    },
    {
      id: 4,
      title: "Influence Ethically, Not Manipulatively",
      desc: "Build trust, credibility, and emotional connection using honest, science-backed methods."
    }
  ].map((item, index) => (
    <motion.div 
      key={item.id}
      initial={{ x: 100, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ 
        duration: 1.4, 
        delay: index * 0.15,
        ease: "easeOut" 
      }}
    >
      <div className="w-8 h-8 bg-[#0451FF] rounded-full flex items-center justify-center text-white font-bold text-sm mb-3">
        {item.id}
      </div>
      <h4 className="font-bold text-[#0451FF] text-[18px] mb-2" style={{lineHeight: '27px'}}>
        {item.title}
      </h4>
      <p className="text-[16px] text-justify text-[#444444] leading-relaxed" style={{lineHeight: '24px'}}>
        {item.desc}
      </p>
    </motion.div>
  ))}
</div>
          </div>
        </div>
      </div>
    </section>
    <section>
        <div className="w-full bg-gradient-to-b from-[#0451FF] to-[#001A3D] py-16 px-8">
     <div className="max-w-6xl mx-auto">
  {/* Header */}
  <motion.div 
    className="text-center mb-16" 
    style={{lineHeight: '-0.4px'}}
    initial={{ x: -100, opacity: 0 }}
    whileInView={{ x: 0, opacity: 1 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: 0.6, ease: "easeOut" }}
  >
    <h2 className="text-white text-2xl font-semibold mb-2">
      STOP CHASING ATTENTION
    </h2>
    <h1 className="text-[#FFDD00] text-5xl font-bold mb-4">
      START ENGINEERING IT
    </h1>
    <div className="w-32 h-1 bg-white mx-auto"></div>
  </motion.div>
  
  {/* Three Columns */}
  <div className="grid grid-cols-1 md:grid-cols-3 gap-11">
    {/* The Truth */}
    <motion.div 
      className="flex gap-4"
      initial={{ x: -100, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
    >
      <div className="w-1 bg-[#FFDD00] flex-shrink-0"></div>
      <div>
        <h3 className="text-[#0451FF] text-xl font-bold mb-2">
          <span className="relative inline-block">
            <span className="relative z-10 px-2">The Truth</span>
            <span className="absolute inset-0 bg-[#FFDD00] transform -skew-x-7"></span>
          </span>
        </h3>
        <p className="text-white text-sm leading-relaxed">
          Attention is not random. It follows patterns, triggers, and psychological principles.
        </p>
      </div>
    </motion.div>
    
    {/* The Solution */}
    <motion.div 
      className="flex gap-4"
      initial={{ x: -100, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
    >
      <div className="w-1 bg-[#FFDD00] flex-shrink-0"></div>
      <div>
        <h3 className="text-[#0451FF] text-xl font-bold mb-2">
          <span className="relative inline-block">
            <span className="relative z-10 px-2">The Solution</span>
            <span className="absolute inset-0 bg-[#FFDD00] transform -skew-x-6"></span>
          </span>
        </h3>
        <p className="text-white text-sm leading-relaxed">
          When you understand these patterns, you can design communication that commands attention.
        </p>
      </div>
    </motion.div>
    
    {/* The Result */}
    <motion.div 
      className="flex gap-4"
      initial={{ x: -100, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
    >
      <div className="w-1 bg-[#FFDD00] flex-shrink-0"></div>
      <div>
        <h3 className="text-[#0451FF] text-xl font-bold mb-2">
          <span className="relative inline-block">
            <span className="relative z-10 px-2">The Result</span>
            <span className="absolute inset-0 bg-[#FFDD00] transform -skew-x-6"></span>
          </span>
        </h3>
        <p className="text-white text-sm leading-relaxed">
          You stop being invisible and start being inevitable.
        </p>
      </div>
    </motion.div>
  </div>
</div>
       <button onClick={() =>
                  (window.location.href = "/books/ae/checkout")
                } className="mt-20 cursor-pointer  px-5 flex mx-auto justify-center items-center lg:w-[501px] h-[65px] rounded-2xl bg-white py-5 text-[16px] sm:text-[18px] md:text-[20px] lg:text-[24px] font-bold text-[#0451FF] shadow-lg hover:scale-[1.02] transition">
        <span className="inline-block animate-wiggle mr-2">👉</span> Get Instant Access — Just ₹99
      </button>
    </div>
    </section>
    <section>
  <div className="w-full max-w-7xl mx-auto 
    px-2 sm:px-6 md:px-8 lg:px-8 
    py-10 sm:py-12 md:py-16 lg:py-16">

    {/* Top Section */}
    <div className="flex flex-col md:flex-row gap-8 md:gap-10 lg:gap-12 mb-10 lg:mb-12">

      {/* Left - Text Content */}
      <motion.div  initial={{ x: -100, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }} className="flex-1 text-center md:text-left">
        <h2 className="text-black 
          text-[24px] sm:text-[28px] md:text-[30px] lg:text-[32px] 
          font-bold">
          WHAT EXACTLY IS
        </h2>

        <h1 className="text-[#0451FF] 
          text-[32px] sm:text-[36px] md:text-[40px] lg:text-[44px] 
          font-bold mb-3" style={{lineHeight: '40px'}}>
          ATTENTION ENGINEERING?
        </h1>

        <p className="text-gray-700 
          text-[14px] sm:text-[15px] md:text-[16px] lg:text-[16px] 
          leading-relaxed text-justify">
          Attention Engineering is the science of understanding how people decide what to notice, ignore, and remember. It teaches you how to structure ideas so they feel clear, important, and trustworthy within seconds. Instead of chasing attention, you learn to design communication that works with the human brain. The result is influence that is ethical, repeatable, and lasting.
        </p>
      </motion.div>

      {/* Right - Book Image */}
    <div className="flex-1 flex justify-center items-center">
  <motion.img  initial={{ x: 100, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
    loading="lazy"
    src={imgherosection}
    alt="Attention Engineering Book"
    className="w-full 
      max-w-[260px] sm:max-w-[320px] md:max-w-[350px] lg:max-w-md 
      rounded-lg shadow-lg"
   
  />
      </div>
    </div>

    {/* Bottom Section - Four Cards */}
    <motion.div className="grid 
      grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 
      gap-6 
      h-auto lg:h-[263px]" initial={{ y: 100, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}>

      {/* Psychology Card */}
      <div className="bg-gradient-to-b from-[#0451FF] to-[#001A3D] rounded-2xl p-6 text-white shadow-lg">
        <div className="text-3xl sm:text-4xl mb-4">🧠</div>
        <h3 className="text-[#FFDD00] text-lg sm:text-xl font-bold mb-3">
          Psychology
        </h3>
        <p className="text-white text-[16px] sm:text-[18px] leading-relaxed">
          Understand how the brain processes information and makes decisions
        </p>
      </div>

      {/* Emotion Card */}
      <div className="bg-gradient-to-b from-[#0451FF] to-[#001A3D] rounded-2xl p-6 text-white">
        <div className="text-3xl sm:text-4xl mb-4">❤️</div>
        <h3 className="text-[#FFDD00] text-lg sm:text-xl font-bold mb-3">
          Emotion
        </h3>
        <p className="text-white text-[16px] sm:text-[18px] leading-relaxed">
          Learn to trigger the right feelings at the right moments
        </p>
      </div>

      {/* Structure Card */}
      <div className="bg-gradient-to-b from-[#0451FF] to-[#001A3D] rounded-2xl p-6 text-white">
        <div className="text-3xl sm:text-4xl mb-4">🏗️</div>
        <h3 className="text-[#FFDD00] text-lg sm:text-xl font-bold mb-3">
          Structure
        </h3>
        <p className="text-white text-[16px] sm:text-[18px] leading-relaxed">
          Design your message for maximum clarity and impact
        </p>
      </div>

      {/* Ethics Card */}
      <div className="bg-gradient-to-b from-[#0451FF] to-[#001A3D] rounded-2xl p-6 text-white">
        <div className="text-3xl sm:text-4xl mb-4">⚖️</div>
        <h3 className="text-[#FFDD00] text-lg sm:text-xl font-bold mb-3">
          Ethics
        </h3>
        <p className="text-white text-[16px] sm:text-[18px] leading-relaxed">
          Build trust and authority without manipulation
        </p>
      </div>
    </motion.div>
  </div>
</section>

{/* ===================== NEXT SECTION ===================== */}

<section id='learn'>
  <div className="text-center py-10 sm:py-12 px-4">
    <p className="text-[#001A3D] 
      text-[20px] sm:text-[24px] md:text-[26px] 
      font-bold">
      What You Will Learn Inside
    </p>

    <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold">
      <span className="text-[#0451FF]">Attention Engineering Book?</span>
    </h2>

    <div className="w-20 sm:w-24 md:w-35 h-1.5 bg-[#FFDD00] mx-auto mt-3" />
  </div>

  <div className="w-full max-w-6xl mx-auto 
    px-4 sm:px-6 lg:px-8 
    py-10 sm:py-12">

    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {chapters.map((chapter) => (
              <div
                key={chapter.number}
                className={`animate-card ${isVisible ? 'visible' : ''} flex flex-col items-center text-center`}
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#0451FF] rounded-full flex items-center justify-center mb-4">
                  <span className="text-white text-lg sm:text-xl font-bold">
                    {chapter.number}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-medium text-[#1D1D1D] mb-3 leading-tight">
                  {chapter.title}
                </h3>

                <p className="text-sm sm:text-base text-gray-600 leading-relaxed" style={{lineHeight: '24px'}}>
                  {chapter.description}
                </p>
              </div>
            ))}
          </div>

    {/* CTA */}
    <button onClick={() =>
                  (window.location.href = "/books/ae/checkout")
                } className="mt-10 flex mx-auto justify-center items-center
      w-full sm:w-[360px] md:w-[420px] lg:w-[491px]
      h-[56px] sm:h-[60px] md:h-[65px]
      rounded-2xl bg-[#0451FF]
      text-[16px] sm:text-[18px] cursor-pointer md:text-[22px] lg:text-[24px]
      font-bold text-white shadow-lg hover:scale-[1.02] transition">
        <span className="inline-block animate-wiggle mr-2">👉</span> Get Instant Access — Just ₹99
    </button>
  </div>
</section>

    <section>
            <div className="w-full bg-gradient-to-b from-[#0451FF] to-[#001A3D] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-white text-[32px] font-semibold mb-0">
            WHAT CHANGES
          </h2>
          <h1 className="text-[#FFDD00] text-[50px] sm:text-5xl font-bold mb-4" style={{lineHeight: '45px'}}>
            AFTER YOU READ THIS?
          </h1>
          <div className="w-46 h-1 bg-white mx-auto"></div>
        </div>
        
        {/* Grid of Items */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {changes.map((change, index) => (
            <div 
              key={index}
              className="bg-[#FFFFFF1A] rounded-xl p-6 flex items-center gap-4 border border-blue-500 border-opacity-30"
            >
              {/* Checkmark Circle */}
              <div className="w-8 h-8 bg-[#FFDD00] rounded-full flex items-center justify-center flex-shrink-0">
                <svg 
                  className="w-5 h-5 text-[#0451FF]" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={3} 
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              
              {/* Text */}
              <p className="text-white  text-[18px] text-base font-medium">
                {change.text}
              </p>
            </div>
          ))}
        </div>
        <button onClick={() =>
                  (window.location.href = "/books/ae/checkout")
                } className="mt-20 cursor-pointer  px-5 flex mx-auto justify-center items-center lg:w-[501px] h-[65px] rounded-2xl bg-white py-5 text-[16px] sm:text-[16px] md:text-[20px] lg:text-[24px] font-bold text-[#0451FF] shadow-lg hover:scale-[1.02] transition">
        <span className="inline-block animate-wiggle mr-2">👉</span> Get Instant Access — Just ₹99
      </button>
      <p className='text-[#FFFFFFCC] text-center mt-5 '>One-time payment. Lifetime access.</p>
      </div>
    </div>
    </section>
    <section id='who'>
        <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Header */}
      <div className="text-center mb-12">
        <h2 className="text-gray-900 text-[32px] font-bold">
          THIS BOOK
        </h2>
        <h1 className="text-[#0451FF] text-[45px] font-bold" style={{letterSpacing: '0px',  lineHeight: '45px'}}>
          IS PERFECT FOR YOU IF..
        </h1>
        <div className="w-32 h-1 mt-2 bg-[#FFDD00] mx-auto"></div>
      </div>
      
      {/* Perfect For Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
        {perfectFor.map((item, index) => (
          <div 
            key={index}
            className="bg-blue-50 rounded-xl p-5 flex items-center gap-4"
          >
            {/* Checkmark Circle */}
            <div className="w-7 h-7 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
              <svg 
                className="w-4 h-4 text-white" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={3} 
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            
            {/* Text */}
               <p
  className="text-gray-800 text-base font-bold"
  dangerouslySetInnerHTML={{ __html: item }}
/>
          </div>
        ))}
      </div>
      
      {/* Not For You Header */}
      <div className="text-center mb-8">
        <h2 className="text-gray-900 text-3xl font-bold">
          NOT FOR YOU IF..
        </h2>
      </div>
      
      {/* Not For Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
        {notFor.map((item, index) => (
          <div 
            key={index}
            className="bg-red-50 rounded-xl p-5 flex items-center gap-4"
          >
            {/* X Circle */}
            <div className="w-7 h-7 bg-red-600 rounded-full flex items-center justify-center flex-shrink-0">
              <svg 
                className="w-4 h-4 text-white" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={3} 
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </div>
            
            {/* Text */}
           <p
  className="text-gray-800 text-base font-bold"
  dangerouslySetInnerHTML={{ __html: item }}
/>

          </div>
        ))}
      </div>
      <button onClick={() =>
                  (window.location.href = "/books/ae/checkout")
                } className="mt-10 flex mx-auto justify-center items-center
       sm:w-[460px] md:w-[460px] lg:w-[491px] px-5
      h-[56px] sm:h-[60px] md:h-[65px]
      rounded-2xl bg-[#0451FF] 
      text-[16px] sm:text-[16px] md:text-[20px] lg:text-[24px]
      font-bold text-white shadow-lg cursor-pointer  animate-[pulseSoft_1s_ease-in-out_infinite] hover:scale-[1.02] transition" >
        <span className="inline-block animate-wiggle mr-2">👉</span> Get Instant Access — Just ₹99
    </button>
      </div>
    </section>
    <section>
       <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Header */}
      <div className="text-center mb-16 -mt-20">
        <h2 className="text-gray-900 text-[32px] font-bold mb-0">
          WHY CHOOSE
        </h2>
        <h1 className="text-[#0451FF] text-4xl sm:text-5xl font-bold mb-2">
          ATTENTION ENGINEERING BOOK?
        </h1>
        <div className="w-47 h-1.5 bg-[#FFDD00] mx-auto"></div>
      </div>
      
      {/* Feature 1 */}
      <div className="flex flex-col lg:flex-row items-center gap-12 mb-2"  
    >
        {/* Left - Number and Book Image */}
        <motion.div className="lg:w-1/2 flex justify-center items-center" initial={{ x: -100, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}>
          <div className="relative flex items-center">
            {/* Large Number */}
            <div className="text-[#0451FF] text-[40px] font-bold leading-none  z-10">
              01
            </div>
            
            {/* Book with Ellipse Background */}
            <div className="relative">
              {/* Ellipse Background Image */}
              <img loading = "lazy" 
                src={ellipse} 
                alt="background"
                className="absolute top-3/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-auto z-0"
              />
              
              {/* Book Image */}
              <img loading = "lazy" 
                src={left} 
                alt="Attention Engineering Book"
                className="relative z-20 w-56  rounded-lg transform"
              />
            </div>
          </div>
        </motion.div>
        
        {/* Right - Content */}
        <motion.div className="lg:w-1/2" initial={{ x: 100, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}>
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Science-Backed, Not Guesswork
          </h3>
          <p className="text-gray-600 text-base leading-relaxed text-justify">
            This book is built on real psychology, neuroscience, and human behaviour not random tips. You learn how the brain filters information and what truly makes people stop, listen, and care.
          </p>
        </motion.div>
      </div>
      
      {/* Feature 2 */}
      <div className="flex flex-col lg:flex-row-reverse items-center gap-12">
        {/* Right - Book Image and Number */}
        <motion.div className="lg:w-1/2 flex justify-center items-center" initial={{ x: 100, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}>
          <div className="relative flex items-center">
            {/* Book with Ellipse Background */}
            
            
            {/* Book with Ellipse Background */}
            <div className="relative">
              {/* Ellipse Background Image */}
              <img loading = "lazy" 
                src={ellipse} 
                alt="background"
                className="absolute top-3/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-auto z-0"
              />
              
              {/* Book Image */}
              <img loading = "lazy" 
                src={right} 
                alt="Attention Engineering Book"
                className="relative z-20 w-56  rounded-lg transform"
              />
            </div>
            
            {/* Large Number */}
            <div className="text-[#0451FF] text-[40px] font-bold leading-none  z-10">
              02
            </div>
          </div>
        </motion.div>
        
        {/* Left - Content */}
        <motion.div className="lg:w-1/2" initial={{ x: -100, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}>
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Immediately Actionable Tools & Frameworks
          </h3>
          <p className="text-gray-600 text-base leading-relaxed text-justify">
            You don't just learn concepts—you get practical methods, scripts, and step-by-step communication systems you can apply instantly in conversations, content, sales, leadership, or public speaking.
          </p>
        </motion.div>
      </div>
      <div className="flex flex-col lg:flex-row items-center gap-12 mb-4">
        {/* Left - Number and Book Image */}
        <motion.div className="lg:w-1/2 flex justify-center items-center" initial={{ x: -100, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}>
          <div className="relative flex items-center">
            {/* Large Number */}
            <div className="text-[#0451FF] text-[40px] font-bold leading-none  z-10">
              03
            </div>
            
            {/* Book with Ellipse Background */}
            <div className="relative">
              {/* Ellipse Background Image */}
              <img loading = "lazy" 
                src={ellipse} 
                alt="background"
                className="absolute top-3/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-auto z-0"
              />
              
              {/* Book Image */}
              <img loading = "lazy" 
                src={left} 
                alt="Attention Engineering Book"
                className="relative z-20 w-56  rounded-lg transform"
              />
            </div>
          </div>
        </motion.div>
        
        {/* Right - Content */}
        <motion.div className="lg:w-1/2" initial={{ x: 100, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}>
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Influence That Feels Honest and Human
          </h3>
          <p className="text-gray-600 text-base leading-relaxed text-justify">
Instead of manipulation or pressure tactics, you learn ethical influence how to connect emotionally, build trust, and guide people naturally using your voice, presence, and message.          </p>
        </motion.div>
      </div>
       <div className="flex flex-col lg:flex-row-reverse items-center gap-12">
        {/* Right - Book Image and Number */}
        <motion.div className="lg:w-1/2 flex justify-center items-center" initial={{ x: 100, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}>
          <div className="relative flex items-center">
            {/* Book with Ellipse Background */}
            
            
            {/* Book with Ellipse Background */}
            <div className="relative">
              {/* Ellipse Background Image */}
              <img loading = "lazy" 
                src={ellipse} 
                alt="background"
                className="absolute top-3/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-auto z-0"
              />
              
              {/* Book Image */}
              <img loading = "lazy" 
                src={right} 
                alt="Attention Engineering Book"
                className="relative z-20 w-56  rounded-lg transform"
              />
            </div>
            
            {/* Large Number */}
            <div className="text-[#0451FF] text-[40px] font-bold leading-none  z-10">
              04
            </div>
          </div>
        </motion.div>
        
        {/* Left - Content */}
        <motion.div className="lg:w-1/2" initial={{ x: -100, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}>
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
Designed to Help You Stand Out—Anywhere          </h3>
          <p className="text-gray-600 text-base leading-relaxed text-justify">
Whether you’re an entrepreneur, creator, student, or leader, these tools help you rise above noise, express ideas with confidence, and become someone people remember, respect, and follow.          </p>
        </motion.div>
      </div>
      <button onClick={() =>
                  (window.location.href = "/books/ae/checkout")
                } className="mt-10 cursor-pointer flex mx-auto justify-center items-center
      w-full sm:w-[360px] md:w-[420px] lg:w-[491px]
      h-[66px] sm:h-[70px] md:h-[65px]
      rounded-2xl bg-[#0451FF] py-5
      text-[16px] sm:text-[18px] md:text-[22px] lg:text-[24px]
      font-bold text-white shadow-lg hover:scale-[1.02] transition">
        <span className="inline-block animate-wiggle mr-2">👉</span> Get Instant Access — Just ₹99
    </button>
    </div>
    </section>

    {/* Meet The */}
 {/* Desktop/Tablet version */}
<motion.section className="w-full hidden md:block" initial={{ x: -100, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}>
  <img 
    src={meetTheBg} 
    alt="About the Author - Mr. Umesh Khivasara"
    className="w-full h-auto object-cover"
  />
</motion.section>

{/* Mobile version */}
<motion.section className="w-full block md:hidden" initial={{ x: -100, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}>
  <img 
    src={meetTheBgMobile} 
    alt="About the Author - Mr. Umesh Khivasara"
    className="w-full h-auto object-cover"
  />
</motion.section>

    <section>
      <section>
      <div className="w-full overflow-hidden py-12 md:py-12">
       <style jsx>{`
  @keyframes slide {
    from {
      transform: translateX(0);
    }
    to {
      transform: translateX(-50%);
    }
  }

  .animate-slide {
    display: flex;
    width: max-content;
    animation: slide 20s linear infinite;
  }

  @media (max-width: 1024px) {
    .animate-slide {
      animation-duration: 10s;
    }
  }
`}</style>

        
        <div className="flex animate-slide lg:gap-11 xl:gap-11 sm:gap-4 pt-5">
          {/* First set of images */}
          {images.map((src, index) => (
            <div
              key={`first-${index}`}
              className="flex-shrink-0 w-50 h-70 sm:w-66 px-2 sm:h-60 md:w-68 md:h-85 lg:w-80 lg:h-106 mx-5 sm:mx-1 md:mx-4 overflow-hidden rounded-lg"
            >
              <img
                src={src}
                alt={`Slide ${index + 1}`}
                className="w-full h-full object-cover rounded-lg shadow-lg transition-transform duration-300 ease-in-out hover:scale-110"
              />
            </div>
          ))}
          {/* Duplicate set for seamless loop */}
          {images.map((src, index) => (
            <div
              key={`second-${index}`}
              className="flex-shrink-0 shadow-lg w-50 h-70 sm:w-56 sm:h-40 md:w-64 md:h-72 lg:w-80 lg:h-106 mx-2 sm:mx-1 md:mx-4 overflow-hidden rounded-lg"
            >
              <img
                src={src}
                alt={`Slide ${index + 1}`}
                className="w-full h-full object-cover rounded-lg shadow-lg transition-transform duration-300 ease-in-out hover:scale-110"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
 <div className="w-full bg-white py-12 md:py-2 px-4">
      {/* Decorative top border */}

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-2 md:mb-12">
          <p className="text-[#313131] text-[32px] md:text-[32px] font-medium  tracking-wide">
            WHAT
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
            <span className="text-[#0451FF]">READERS SAY ABOUT BOOK?</span>
          </h2>
          <div className="w-24 md:w-32 h-1 bg-[#FFDD00] mx-auto mt-3"></div>
        </div>

        {/* Testimonials with Navigation */}
        <div className="relative max-w-6xl mx-auto">
          {/* Desktop Layout */}
          <div className="hidden md:flex items-start justify-center gap-4 lg:gap-6">
            {/* Left Arrow */}
            <button
              onClick={prevSlide}
              disabled={currentIndex === 0}
              className={`flex-shrink-0 flex items-center justify-center w-15 h-10 lg:w-12 lg:h-12 rounded-full bg-white border-2 transition-all mt-20
                ${currentIndex === 0 
                  ? 'border-gray-200 text-gray-300 cursor-not-allowed' 
                  : 'border-gray-300 text-gray-600 hover:bg-gray-50 hover:border-gray-400'
                }`}
            >
              <ChevronLeft className="w-5 cursor-pointer h-5 lg:w-6 lg:h-6" />
            </button>

            {/* Testimonials Grid */}
            <div className="grid grid-cols-2 gap-4 lg:gap-6 flex-1 max-w-5xl">
              {getVisibleTestimonials().map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="bg-white rounded-xl border border-gray-200 p-6 lg:p-8 transition-shadow hover:shadow-md"
                >
                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 lg:w-5 lg:h-5 fill-[#FFDD00] text-[#FFDD00]"
                      />
                    ))}
                  </div>

                  {/* Testimonial Text */}
                  <p className="text-gray-700 text-sm lg:text-base leading-relaxed text-justify mb-6 lg:mb-8">
                    {testimonial.text}
                  </p>

                  {/* Author Info */}
                  <div className="flex items-center gap-3">
                    <img loading = "lazy"
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-10 h-10 lg:w-12 lg:h-12 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-semibold text-gray-900 text-sm lg:text-base">
                        {testimonial.name}
                      </h4>
                      <p className="text-gray-600 text-xs lg:text-sm">
                        {testimonial.title}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Arrow */}
            <button
              onClick={nextSlide}
              disabled={currentIndex >= testimonials.length - 2}
              className={`flex-shrink-0 flex items-center cursor-pointer animate-bounce justify-center w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-white border-2 transition-all mt-20
                ${currentIndex >= testimonials.length - 2
                  ? 'border-gray-200 text-gray-300 cursor-not-allowed' 
                  : 'border-gray-300 text-gray-600 hover:bg-gray-50 hover:border-gray-400'
                }`}
            >
              <ChevronRight className="w-5 h-5 lg:w-6 lg:h-6" />
            </button>
          </div>

          {/* Mobile Layout */}
          <div className="md:hidden">
            <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-[#FFDD00] text-[#FFDD00]"
                  />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-gray-700 text-sm leading-relaxed mb-6">
                {testimonials[currentIndex].text}
              </p>

              {/* Author Info */}
              <div className="flex items-center gap-3">
                <img loading = "lazy"
                  src={testimonials[currentIndex].image}
                  alt={testimonials[currentIndex].name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm">
                    {testimonials[currentIndex].name}
                  </h4>
                  <p className="text-gray-600 text-xs">
                    {testimonials[currentIndex].title}
                  </p>
                </div>
              </div>
            </div>

            {/* Mobile Navigation */}
            <div className="flex justify-center items-center gap-4">
              <button
                onClick={prevSlide}
                disabled={currentIndex === 0}
                className={`flex items-center justify-center cursor-pointer animate-bounce w-10 h-10 rounded-full bg-white border-2 transition-all
                  ${currentIndex === 0 
                    ? 'border-gray-200 text-gray-300 cursor-not-allowed' 
                    : 'border-gray-300 text-gray-600 hover:bg-gray-50'
                  }`}
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Dots Indicator */}
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`h-2 rounded-full cursor-pointer animate-bounce transition-all ${
                      index === currentIndex
                        ? 'bg-blue-600 w-6'
                        : 'bg-gray-300 w-2'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={nextSlide}
                disabled={currentIndex >= testimonials.length - 1}
                className={`flex items-center justify-center cursor-pointer animate-bounce w-10 h-10 rounded-full bg-white border-2 transition-all
                  ${currentIndex >= testimonials.length - 1
                    ? 'border-gray-200 text-gray-300 cursor-not-allowed' 
                    : 'border-gray-300 text-gray-600 hover:bg-gray-50'
                  }`}
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <div className="flex justify-center mt-8 md:mt-5 mb-10">
         <button onClick={() =>
                  (window.location.href = "/books/ae/checkout")
                } className="mt-10 cursor-pointer flex mx-auto justify-center items-center
      w-full sm:w-[360px] md:w-[420px] lg:w-[491px]
      h-[66px] sm:h-[70px] md:h-[65px]
      rounded-2xl bg-[#0451FF] py-5
      text-[16px] sm:text-[18px] md:text-[22px] lg:text-[24px]
      font-bold text-white shadow-lg hover:scale-[1.02] transition">
        <span className="inline-block animate-wiggle mr-2">👉</span> Get Instant Access — Just ₹99
    </button>
        </div>
      </div>
    </div>
    </section>
 <section id="pricing ">
  <div className="w-full h-auto bg-gradient-to-b from-[#0451FF] to-[#001A3D]">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
      {/* Left side - Book Image (Exact 50% width on desktop) */}
      <div className="flex items-center justify-center h-full">
        <motion.img 
          loading="lazy" 
          src={imageWithBook} 
          alt="Attention Engineering Book"
          className="w-full h-full object-cover" initial={{ x: -100, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}></motion.img>
    
      </div>

      {/* Right side - Pricing Card (Exact 50% width on desktop) */}
      <motion.div className="flex items-center justify-center py-8 sm:py-12 lg:py-20 px-4" initial={{ x: 100, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}>
        <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 md:p-10 w-full max-w-md">
          {/* Pricing */}
          <div className="text-center mb-6 sm:mb-8">
            <p className="text-gray-500 text-xs sm:text-sm mb-2 line-through">
              Regular Price: ₹999
            </p>
            <div className="text-5xl sm:text-6xl md:text-7xl font-bold text-[#0451FF] mb-3">
              ₹99
            </div>
            <p className="text-gray-600 text-sm sm:text-base">
              One-time payment
            </p>
          </div>

          {/* Features List */}
          <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="flex-shrink-0">
                  <Check className="w-4 h-4 sm:w-5 sm:h-5 text-green-500" strokeWidth={3} />
                </div>
                <p className="text-gray-700 text-sm sm:text-base">
                  {feature}
                </p>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <button 
            onClick={() => (window.location.href = "/books/ae/checkout")} 
            className="w-full cursor-pointer bg-gradient-to-b from-[#0451FF] to-[#001A3D] hover:opacity-90 text-white font-semibold px-4 sm:px-6 py-3 sm:py-4 rounded-lg shadow-lg transition-opacity flex items-center justify-center gap-2 text-sm sm:text-base md:text-lg mb-4"
          >
        <span className="inline-block animate-wiggle mr-2">👉</span> Get Instant Access — Just ₹99
          </button>

          {/* Security Text */}
          <p className="text-center text-gray-500 text-xs sm:text-sm">
            Secure payment • Instant delivery
          </p>
        </div>
      </motion.div>
    </div>
  </div>
</section>
 
    <section className="w-full bg-gray-50 py-12 md:py-16 lg:py-20 px-4" id='faq'>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10 md:mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6">
            Frequently Asked <span className="text-[#0451FF]">Questions</span>
          </h2>
          <p className="text-gray-600 text-sm md:text-base lg:text-lg max-w-3xl mx-auto leading-relaxed px-4">
            Because understanding attention is the fastest way to elevate your communication,
            influence, and impact in every area of life.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white cursor-pointer  rounded-lg border border-gray-200 shadow-sm overflow-hidden transition-all hover:shadow-md"
            >
              {/* Question */}
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full  flex items-center cursor-pointer justify-between p-5 md:p-6 text-left transition-colors hover:bg-gray-50"
              >
                <span className="text-gray-900 font-medium text-base md:text-lg pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 md:w-6 md:h-6 text-[#0451FF] cursor-pointer  flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* Answer */}
              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-5 md:px-6 pb-5 md:pb-6 pt-0">
                  <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
     <div className="min-h-screen xl:-mt-15 bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
  <div className="max-w-7xl mx-auto">
    <div className="flex justify-center mb-8">
      {/* <div className="flex justify-center mb-8"> */}
          <h2 className="text-4xl font-bold text-[#0451FF] relative inline-block overflow-visible">
            <span className="absolute inset-0 bg-[#FFDD00] transform -skew-x-12"></span>
            <span className="relative px-6 py-2 block">Image Gallery</span>
          </h2>
        {/* </div> */}
    </div>

  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
  {imagess.slice(0, 12).map((image) => (
    <div
      key={image.id}
      className="relative overflow-hidden rounded-lg shadow-md hover:shadow-xl  transition-shadow duration-300 group bg-gray-100"
    >
      <img
        src={image.url}
        alt={image.alt}
        className="
           w-[540px]
          h-[240px] sm:h-[280px] md:h-[320px] lg:h-[360px]
          object-contain
          object-center
          transform group-hover:scale-105
          transition-transform duration-400
        "
      />
    </div>
  ))}
</div>


  </div>
</div>

    {/* <section className="py-12 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {images.map((image, index) => (
            <div 
              key={index}
              className="relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300"
            >
              <img
                src={image}
                alt={`Customer ${index + 1}`}
                className="w-full h-full object-cover aspect-[3/4] hover:scale-105 transition-transform duration-300"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section> */}
    <section>
        <footer className="w-full bg-gradient-to-b from-[#001A3D] to-[#0451FF] text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 py-8 md:py-12 lg:py-16 text-justify">
        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-16 md:gap-10 lg:gap-24 justify-center mx-auto flex">
          
          {/* About The Author */}
          <div>
            <img src={logo} alt="" className='w-[120px] lg:-mt-5  xl:-mt-10 h-[50px]  md:h-[70px] md:w-[120px] xl:w-[180px] h-[70px] mb-4 shadow-none' />
            <h3 className="text-[#FFDD00] xl:mt-5 lg:mt-7 md:mt-5 font-semibold text-sm md:text-base mb-3 md:mb-4">
              About The Author
            </h3>
            <p className="text-white text-xs text-justify md:text-sm leading-relaxed opacity-90">
              Umesh Khivasara is an entrepreneur, communication strategist, and founder of Ukvalley Technologies. He has trained 10,000+ professionals across 7+ countries in the art and science of ethical influence.
            </p>
          </div>

          {/* Quick Access */}
          <div id='#learn' className='lg:ml-19 xl:mt-15 lg:mt-20 md:mt-20 md:ml-12 '>
            <h3 className="text-[#FFDD00] font-semibold text-sm md:text-base mb-3 md:mb-4">
              Quick Access
            </h3>
            <ul className="space-y-1">
              <li>
                <a href="#learn" className="text-white text-xs md:text-sm hover:text-[#FFDD00] transition-colors">
                  What You'll Learn
                </a>
              </li>
              <li>
                <a href="#who" className="text-white text-xs md:text-sm hover:text-[#FFDD00] transition-colors">
                  Who This Is For
                </a>
              </li>
              <li>
                <a href="#pricing" className="text-white text-xs md:text-sm hover:text-[#FFDD00] transition-colors">
                  Pricing & Instant Access
                </a>
              </li>
              <li>
                <a href="#faq" className="text-white text-xs md:text-sm hover:text-[#FFDD00] transition-colors">
                  FAQs
                </a>
              </li>
            </ul>
          </div>

          {/* Trust & Transparency */}
          <div className='xl:mt-15 lg:mt-20 md:mt-20 xl:ml-0 lg:ml-0 md:ml-5'>
            <h3 className="text-[#FFDD00] font-semibold text-sm md:text-base mb-3 md:mb-4">
              Trust & Transparency
            </h3>
            <ul className="space-y-2">
              <li className="text-white text-xs md:text-sm opacity-90">
                Secure payment
              </li>
              <li className="text-white text-xs md:text-sm opacity-90">
                Instant digital access
              </li>
              <li className="text-white text-xs md:text-sm opacity-90">
                No subscriptions
              </li>
              <li className="text-white text-xs md:text-sm opacity-90">
                No hidden charges
              </li>
            </ul>
          </div>

          {/* Connect */}
         
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-blue-700 pb-24">
        <div className="max-w-7xl mx-auto px-4 py-4 md:py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4">
            {/* Copyright */}
            <p className="text-white text-xs md:text-sm opacity-75 text-center sm:text-left">
              © 2026 Umesh Khivasara. All rights reserved.
            </p>

            {/* Links */}
            <div className="flex gap-4 md:gap-6">
              <a 
                href="/books/ae/privacy-policy" 
                className="text-white text-xs md:text-sm opacity-75 hover:opacity-100 hover:text-[#FFDD00] transition-all"
              >
                Privacy Policy
              </a>
              <a 
                href="/books/ae/terms-and-conditions" 
                className="text-white text-xs md:text-sm opacity-75 hover:opacity-100 hover:text-[#FFDD00] transition-all"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
    </section>
    </div>
    </>
  )
}
