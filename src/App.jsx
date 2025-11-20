import React, { useState, useEffect } from 'react';
import { BookOpen, Heart, Save, MessageCircle, Loader, ChevronDown, ChevronUp } from 'lucide-react';

export default function BibleWisdomApp() {
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [currentResponse, setCurrentResponse] = useState(null);
  const [savedDevotionals, setSavedDevotionals] = useState(() => {
    // Load saved devotionals from localStorage on initial load
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('bibleWisdomDevotionals');
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });
  const [activeTab, setActiveTab] = useState('home');
  const [expandedDevo, setExpandedDevo] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Save devotionals to localStorage whenever they change
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('bibleWisdomDevotionals', JSON.stringify(savedDevotionals));
    }
  }, [savedDevotionals]);

  const categories = [
    { id: 'all', name: 'All Topics', icon: '📚', color: 'purple' },
    { id: 'grief', name: 'Grief & Loss', icon: '💔', color: 'blue' },
    { id: 'marriage', name: 'Marriage', icon: '💑', color: 'pink' },
    { id: 'parenting', name: 'Parenting', icon: '👨‍👩‍👧', color: 'green' },
    { id: 'anxiety', name: 'Anxiety & Fear', icon: '😰', color: 'yellow' },
    { id: 'faith', name: 'Faith & Doubt', icon: '🙏', color: 'indigo' },
    { id: 'forgiveness', name: 'Forgiveness', icon: '🤝', color: 'teal' },
    { id: 'relationships', name: 'Relationships', icon: '❤️', color: 'red' },
    { id: 'work', name: 'Work & Career', icon: '💼', color: 'gray' },
    { id: 'purpose', name: 'Purpose & Calling', icon: '🎯', color: 'orange' },
    { id: 'financial', name: 'Financial Stress', icon: '💰', color: 'emerald' },
    { id: 'health', name: 'Health & Healing', icon: '⚕️', color: 'cyan' },
    { id: 'loneliness', name: 'Loneliness', icon: '🌙', color: 'violet' },
    { id: 'other', name: 'Other', icon: '✨', color: 'slate' }
  ];

  const suggestedQuestions = [
    { text: "How do I deal with the grief of losing a loved one?", category: 'grief' },
    { text: "My marriage is struggling, where do I start?", category: 'marriage' },
    { text: "How can I be a better parent according to the Bible?", category: 'parenting' },
    { text: "I'm overwhelmed with anxiety, what does God say?", category: 'anxiety' },
    { text: "I'm doubting my faith, is that okay?", category: 'faith' },
    { text: "How do I forgive someone who deeply hurt me?", category: 'forgiveness' },
    { text: "I'm struggling in a difficult relationship, what should I do?", category: 'relationships' },
    { text: "I hate my job, should I stay or go?", category: 'work' },
    { text: "How do I find God's purpose for my life?", category: 'purpose' },
    { text: "I'm drowning in debt and financial stress, help!", category: 'financial' },
    { text: "I'm facing a health crisis, where is God?", category: 'health' },
    { text: "I feel so alone, does God care?", category: 'loneliness' },
    { text: "How do I deal with a difficult family member?", category: 'relationships' },
    { text: "I'm feeling burnt out, what should I do?", category: 'work' },
    { text: "How can I grow closer to God?", category: 'faith' }
  ];

  const lottieAnimations = {
    bible: {"v":"5.12.2","fr":29.9700012207031,"ip":0,"op":90.0000036657751,"w":1000,"h":1000,"nm":"Education-07","ddd":0,"assets":[{"id":"comp_0","nm":"Pre-comp 1","fr":29.9700012207031,"layers":[{"ddd":0,"ind":1,"ty":4,"nm":"Layer 2 Outlines","sr":1,"ks":{"o":{"a":1,"k":[{"i":{"x":[0.667],"y":[1]},"o":{"x":[0.333],"y":[0]},"t":26,"s":[0]},{"t":47.0000019143492,"s":[100]}],"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[542.624,500.001,0],"ix":2,"l":2},"a":{"a":0,"k":[86.527,126.863,0],"ix":1,"l":2},"s":{"a":1,"k":[{"i":{"x":[0.667,0.667,0.667],"y":[1,1,1]},"o":{"x":[0.333,0.333,0.333],"y":[0,0,0]},"t":26,"s":[150,150,100]},{"t":47.0000019143492,"s":[100,100,100]}],"ix":6,"l":2}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0]],"v":[[-86.277,-21.205],[86.277,-21.205],[86.277,21.205],[-86.277,21.205]],"c":true},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[0.944999964097,0.470999983245,0.419999994016,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[86.527,78.739],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 1","np":2,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false},{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0]],"v":[[21.205,126.613],[-21.205,126.613],[-21.205,-126.613],[21.205,-126.613]],"c":true},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[0.944999964097,0.470999983245,0.419999994016,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[86.527,126.863],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 2","np":2,"cix":2,"bm":0,"ix":2,"mn":"ADBE Vector Group","hd":false}],"ip":0,"op":90.0000036657751,"st":0,"ct":1,"bm":0},{"ddd":0,"ind":2,"ty":4,"nm":"Layer 3 Outlines","sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[500,500,0],"ix":2,"l":2},"a":{"a":0,"k":[241.209,325.263,0],"ix":1,"l":2},"s":{"a":1,"k":[{"i":{"x":[0.667,0.667,0.667],"y":[1,1,1]},"o":{"x":[0.333,0.333,0.333],"y":[0,0,0]},"t":0,"s":[0,0,100]},{"t":26.0000010590017,"s":[100,100,100]}],"ix":6,"l":2}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,0],[0,-21.218],[0,0],[-21.216,0],[0,0]],"o":[[0,0],[-21.216,0],[0,0],[0,21.217],[0,0],[0,0]],"v":[[49.856,-325.013],[-11.44,-325.013],[-49.856,-286.596],[-49.856,286.598],[-11.44,325.013],[49.856,325.013]],"c":true},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[0.944999964097,0.470999983245,0.419999994016,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[50.106,325.263],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 1","np":2,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false},{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,0],[0,-21.218],[0,0],[-21.215,0],[0,0],[0,0]],"o":[[-21.215,0],[0,0],[0,21.217],[0,0],[0,0],[0,0]],"v":[[-202.543,-325.013],[-240.959,-286.596],[-240.959,286.598],[-202.543,325.013],[240.959,325.013],[240.959,-325.013]],"c":true},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[0.936999990426,0.952999997606,0.961000031116,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[241.209,325.263],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 2","np":2,"cix":2,"bm":0,"ix":2,"mn":"ADBE Vector Group","hd":false}],"ip":0,"op":90.0000036657751,"st":0,"ct":1,"bm":0}]}],"layers":[{"ddd":0,"ind":1,"ty":0,"nm":"Pre-comp 1","refId":"comp_0","sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[500,500,0],"ix":2,"l":2},"a":{"a":0,"k":[500,500,0],"ix":1,"l":2},"s":{"a":1,"k":[{"i":{"x":[0.667,0.667,0.667],"y":[1,1,1]},"o":{"x":[0.333,0.333,0.333],"y":[0,0,0]},"t":47,"s":[100,100,100]},{"i":{"x":[0.667,0.667,0.667],"y":[1,1,1]},"o":{"x":[0.333,0.333,0.333],"y":[0,0,0]},"t":69,"s":[90,90,100]},{"t":86.0000035028518,"s":[100,100,100]}],"ix":6,"l":2}},"ao":0,"w":1000,"h":1000,"ip":0,"op":90.0000036657751,"st":0,"bm":0}],"markers":[],"props":{}},
    cross: {"v":"5.7.4","fr":30,"ip":0,"op":90,"w":512,"h":512,"nm":"Mark_Christ","ddd":0,"assets":[{"id":"comp_0","layers":[{"ddd":0,"ind":1,"ty":4,"nm":"Christ","sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":0,"k":[256,256,0],"ix":2,"l":2},"a":{"a":0,"k":[0,0,0],"ix":1,"l":2},"s":{"a":0,"k":[100,100,100],"ix":6,"l":2}},"ao":0,"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":0,"k":{"i":[[0,-9.066],[0,0],[9.066,0],[0,0],[0,-9.066],[0,0],[9.066,0],[0,0],[0,9.066],[0,0],[9.066,0],[0,0],[0,9.066],[0,0],[-9.066,0],[0,0],[0,9.066],[0,0],[-9.066,0],[0,0],[0,-9.066],[0,0],[-9.066,0],[0,0]],"o":[[0,0],[0,9.066],[0,0],[-9.066,0],[0,0],[0,9.066],[0,0],[-9.066,0],[0,0],[0,-9.066],[0,0],[-9.066,0],[0,0],[0,-9.066],[0,0],[9.066,0],[0,0],[0,-9.066],[0,0],[9.066,0],[0,0],[0,9.066],[0,0],[9.066,0]],"v":[[120.713,-75.897],[120.713,-47.191],[104.297,-30.775],[47.191,-30.775],[30.775,-14.359],[30.775,181.584],[14.359,198],[-14.359,198],[-30.775,181.584],[-30.775,-14.359],[-47.191,-30.775],[-104.297,-30.775],[-120.713,-47.191],[-120.713,-75.897],[-104.297,-92.313],[-47.191,-92.313],[-30.775,-108.729],[-30.775,-181.584],[-14.359,-198],[14.359,-198],[30.775,-181.584],[30.775,-108.729],[47.191,-92.313],[104.297,-92.313]],"c":true},"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"fl","c":{"a":0,"k":[0,0,0,1],"ix":4},"o":{"a":0,"k":100,"ix":5},"r":1,"bm":0,"nm":"Fill 1","mn":"ADBE Vector Graphic - Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[0,0],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Group 1","np":2,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":0,"op":90,"st":0,"bm":0}]}],"layers":[{"ddd":0,"ind":1,"ty":0,"nm":"Christ","refId":"comp_0","sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0.25,"y":1},"o":{"x":0.333,"y":0},"t":24,"s":[256,256,0],"to":[0,-11,0],"ti":[0,11,0]},{"t":44,"s":[256,190,0]}],"ix":2,"l":2},"a":{"a":0,"k":[256,256,0],"ix":1,"l":2},"s":{"a":1,"k":[{"i":{"x":[0.35,0.35,0.667],"y":[1,1,1]},"o":{"x":[0.333,0.333,0.333],"y":[0,0,0]},"t":9,"s":[60,60,100]},{"t":24,"s":[33.6,33.6,100]}],"ix":6,"l":2}},"ao":0,"w":512,"h":512,"ip":0,"op":90,"st":0,"bm":0},{"ddd":0,"ind":2,"ty":4,"nm":"Mark","sr":1,"ks":{"o":{"a":0,"k":100,"ix":11},"r":{"a":0,"k":0,"ix":10},"p":{"a":1,"k":[{"i":{"x":0.25,"y":1},"o":{"x":0.333,"y":0},"t":24,"s":[259,256,0],"to":[0,-10.833,0],"ti":[0,10.833,0]},{"t":44,"s":[259,191,0]}],"ix":2,"l":2},"a":{"a":0,"k":[3,-62.75,0],"ix":1,"l":2},"s":{"a":1,"k":[{"i":{"x":[0.35,0.35,0.35],"y":[1,1,1]},"o":{"x":[0.333,0.333,0.333],"y":[0,0,0]},"t":9,"s":[144,144,100]},{"t":24,"s":[100,100,100]}],"ix":6,"l":2}},"ao":0,"hasMask":true,"masksProperties":[{"inv":false,"mode":"s","pt":{"a":0,"k":{"i":[[-76.353,0],[0,-76.353],[76.353,0],[0,76.353]],"o":[[76.353,0],[0,76.353],[-76.353,0],[0,-76.353]],"v":[[0.5,-200.75],[138.75,-62.5],[0.5,75.75],[-137.75,-62.5]],"c":true},"ix":1},"o":{"a":0,"k":100,"ix":3},"x":{"a":0,"k":0,"ix":4},"nm":"Mask 2"}],"shapes":[{"ty":"gr","it":[{"ind":0,"ty":"sh","ix":1,"ks":{"a":1,"k":[{"i":{"x":0.25,"y":1},"o":{"x":0.333,"y":0},"t":24,"s":[{"i":[[-91.679,0],[2.449,-91.647],[73.375,0.203],[0,93.75]],"o":[[91.679,0],[-3,112.25],[-90.375,-0.25],[0,-91.679]],"v":[[0,-166],[166,0],[0.625,166.5],[-166,0]],"c":true}]},{"t":44,"s":[{"i":[[-91.679,0],[0,-91.679],[0,-1],[0,147]],"o":[[91.679,0],[0,147],[0,1],[0,-91.679]],"v":[[0,-166],[166,0],[0,301],[-166,0]],"c":true}]}],"ix":2},"nm":"Path 1","mn":"ADBE Vector Shape - Group","hd":false},{"ty":"gf","o":{"a":0,"k":100,"ix":10},"r":1,"bm":0,"g":{"p":3,"k":{"a":0,"k":[0,0.267,0.761,0.98,0.5,0.251,0.635,0.925,1,0.235,0.51,0.871],"ix":9}},"s":{"a":0,"k":[0,-100],"ix":5},"e":{"a":0,"k":[0,240],"ix":6},"t":1,"nm":"Gradient Fill 1","mn":"ADBE Vector Graphic - G-Fill","hd":false},{"ty":"tr","p":{"a":0,"k":[0,-63],"ix":2},"a":{"a":0,"k":[0,0],"ix":1},"s":{"a":0,"k":[100,100],"ix":3},"r":{"a":0,"k":0,"ix":6},"o":{"a":0,"k":100,"ix":7},"sk":{"a":0,"k":0,"ix":4},"sa":{"a":0,"k":0,"ix":5},"nm":"Transform"}],"nm":"Ellipse 1","np":2,"cix":2,"bm":0,"ix":1,"mn":"ADBE Vector Group","hd":false}],"ip":0,"op":90,"st":0,"bm":0}],"markers":[]}
  };

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lottie-web/5.12.2/lottie.min.js';
    script.async = true;
    document.body.appendChild(script);

    script.onload = () => {
      if (window.lottie) {
        window.lottie.loadAnimation({
          container: document.getElementById('bible-animation'),
          renderer: 'svg',
          loop: true,
          autoplay: true,
          animationData: lottieAnimations.bible
        });
      }
    };

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const handleSubmit = async () => {
    if (!question.trim()) return;

    setLoading(true);
    try {
      const response = await fetch("/.netlify/functions/generate-devotional", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: question
        })
      });

      if (!response.ok) {
        throw new Error("Failed to generate devotional");
      }

      const data = await response.json();
      let responseText = data.content[0].text;
      
      // Strip any markdown formatting
      responseText = responseText.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
      
      const parsedResponse = JSON.parse(responseText);
      
      const devotionalData = {
        id: Date.now(),
        question: question,
        timestamp: new Date().toLocaleString(),
        ...parsedResponse,
        notes: ''
      };
      
      setCurrentResponse(devotionalData);
      setQuestion('');
    } catch (error) {
      console.error("Error:", error);
      alert("There was an error generating your devotional. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const saveDevotional = () => {
    if (currentResponse && !savedDevotionals.find(d => d.id === currentResponse.id)) {
      setSavedDevotionals([currentResponse, ...savedDevotionals]);
      alert("Devotional saved!");
    }
  };

  const updateNotes = (id, notes) => {
    setSavedDevotionals(savedDevotionals.map(d => 
      d.id === id ? { ...d, notes } : d
    ));
    if (currentResponse && currentResponse.id === id) {
      setCurrentResponse({ ...currentResponse, notes });
    }
  };

  const deleteDevotional = (id) => {
    setSavedDevotionals(savedDevotionals.filter(d => d.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div id="bible-animation" className="w-12 h-12"></div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Bible Wisdom
                </h1>
                <p className="text-sm text-gray-600">Find guidance in God's Word</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setActiveTab('home')}
                className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-all ${
                  activeTab === 'home'
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <BookOpen size={18} />
                <span className="hidden sm:inline">Ask</span>
              </button>
              <button
                onClick={() => setActiveTab('saved')}
                className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-all ${
                  activeTab === 'saved'
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Heart size={18} />
                <span className="hidden sm:inline">Saved</span>
                {savedDevotionals.length > 0 && (
                  <span className="bg-white text-purple-600 text-xs font-bold px-2 py-0.5 rounded-full">
                    {savedDevotionals.length}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Home Tab */}
        {activeTab === 'home' && (
          <div className="space-y-6">
            {/* Suggested Questions */}
            <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-2xl shadow-md p-6 border border-purple-100">
              <button
                onClick={() => setShowSuggestions(!showSuggestions)}
                className="w-full flex items-center justify-between text-left"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-gradient-to-r from-purple-500 to-blue-500 p-2 rounded-lg">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-800">Need Inspiration?</h3>
                    <p className="text-sm text-gray-600">Browse common questions people ask</p>
                  </div>
                </div>
                {showSuggestions ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
              </button>

              {showSuggestions && (
                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
                  {suggestedQuestions.map((sq, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setQuestion(sq.text);
                        setShowSuggestions(false);
                      }}
                      className="text-left p-4 bg-white hover:bg-purple-50 rounded-lg border border-gray-200 hover:border-purple-300 transition-all group"
                    >
                      <div className="flex items-start gap-3">
                        <span className="text-2xl flex-shrink-0">
                          {categories.find(c => c.id === sq.category)?.icon || '💭'}
                        </span>
                        <div className="flex-1">
                          <p className="text-gray-800 group-hover:text-purple-700 font-medium transition-colors">
                            {sq.text}
                          </p>
                          <span className="text-xs text-gray-500 mt-1 inline-block">
                            {categories.find(c => c.id === sq.category)?.name}
                          </span>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Question Input */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
              <label className="block text-lg font-semibold text-gray-800 mb-3">
                What's on your heart today?
              </label>
              <textarea
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Share your question, struggle, or what you're seeking wisdom about... (e.g., 'How do I deal with grief?' or 'I'm struggling with forgiveness')"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-400 focus:ring focus:ring-purple-200 focus:outline-none resize-none"
                rows="4"
                disabled={loading}
              />
              <button
                onClick={handleSubmit}
                disabled={loading || !question.trim()}
                className="mt-4 w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-3 px-6 rounded-xl font-semibold hover:from-blue-600 hover:to-purple-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader className="animate-spin" size={20} />
                    Finding Wisdom...
                  </>
                ) : (
                  <>
                    <BookOpen size={20} />
                    Get Biblical Wisdom
                  </>
                )}
              </button>
            </div>

            {/* Response Display */}
            {currentResponse && (
              <div className="space-y-4">
                {/* Short Answer */}
                <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl shadow-lg p-6 text-white">
                  <div className="flex items-start gap-3 mb-4">
                    <Heart className="mt-1 flex-shrink-0" size={24} />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="bg-white bg-opacity-20 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-2">
                          {categories.find(c => c.id === currentResponse.category)?.icon || '✨'}
                          {categories.find(c => c.id === currentResponse.category)?.name || 'Other'}
                        </span>
                      </div>
                      <h3 className="text-sm font-medium opacity-90 mb-2">Your Question:</h3>
                      <p className="text-lg mb-4">{currentResponse.question}</p>
                      <h3 className="text-xl font-bold mb-3">Here's What God's Word Says:</h3>
                      <p className="text-lg leading-relaxed">{currentResponse.shortAnswer}</p>
                    </div>
                  </div>
                  <div className="bg-white bg-opacity-20 rounded-xl p-4 mt-4 backdrop-blur-sm">
                    <p className="text-sm font-semibold mb-2">{currentResponse.scriptureReference} (ESV)</p>
                    <p className="text-base italic leading-relaxed">{currentResponse.scripture}</p>
                  </div>
                </div>

                {/* Full Devotional */}
                <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                      <BookOpen className="text-purple-600" size={28} />
                      Today's Devotional
                    </h3>
                    <button
                      onClick={saveDevotional}
                      className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg hover:shadow-lg transition-all"
                    >
                      <Save size={18} />
                      Save
                    </button>
                  </div>
                  <div className="prose prose-lg max-w-none">
                    <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                      {currentResponse.devotional}
                    </p>
                  </div>
                  
                  {/* Notes Section */}
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                      <MessageCircle size={18} />
                      Personal Notes & Reflections
                    </label>
                    <textarea
                      value={currentResponse.notes}
                      onChange={(e) => updateNotes(currentResponse.id, e.target.value)}
                      placeholder="Write your thoughts, prayers, or how you'll apply this wisdom..."
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-400 focus:ring focus:ring-purple-200 focus:outline-none resize-none"
                      rows="3"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Saved Tab */}
        {activeTab === 'saved' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Saved Devotionals</h2>
              {savedDevotionals.length > 0 && (
                <span className="text-gray-600">
                  {savedDevotionals.filter(d => selectedCategory === 'all' || d.category === selectedCategory).length} devotionals
                </span>
              )}
            </div>

            {/* Category Filter */}
            {savedDevotionals.length > 0 && (
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
                <h3 className="text-sm font-semibold text-gray-700 mb-4">Filter by Topic</h3>
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => {
                    const count = cat.id === 'all' 
                      ? savedDevotionals.length 
                      : savedDevotionals.filter(d => d.category === cat.id).length;
                    
                    if (count === 0 && cat.id !== 'all') return null;
                    
                    return (
                      <button
                        key={cat.id}
                        onClick={() => setSelectedCategory(cat.id)}
                        className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 ${
                          selectedCategory === cat.id
                            ? `bg-gradient-to-r from-${cat.color}-500 to-${cat.color}-600 text-white shadow-lg`
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        <span>{cat.icon}</span>
                        <span>{cat.name}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${
                          selectedCategory === cat.id
                            ? 'bg-white bg-opacity-30'
                            : 'bg-gray-200'
                        }`}>
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {savedDevotionals.length > 0 && savedDevotionals.filter(d => selectedCategory === 'all' || d.category === selectedCategory).length === 0 && (
              <div className="bg-white rounded-2xl shadow-lg p-12 text-center border border-gray-100">
                <span className="text-6xl mb-4 block">
                  {categories.find(c => c.id === selectedCategory)?.icon}
                </span>
                <p className="text-gray-600 text-lg">No devotionals in this category yet.</p>
                <p className="text-gray-500 mt-2">Try a different filter or create more devotionals!</p>
              </div>
            )}

            {savedDevotionals.length === 0 ? (
              <div className="bg-white rounded-2xl shadow-lg p-12 text-center border border-gray-100">
                <Heart className="mx-auto mb-4 text-gray-400" size={48} />
                <p className="text-gray-600 text-lg">No saved devotionals yet.</p>
                <p className="text-gray-500 mt-2">Save devotionals from the Ask tab to build your collection!</p>
              </div>
            ) : (
              savedDevotionals
                .filter(d => selectedCategory === 'all' || d.category === selectedCategory)
                .map((devo) => (
                <div key={devo.id} className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className={`bg-gradient-to-r from-${categories.find(c => c.id === devo.category)?.color || 'gray'}-500 to-${categories.find(c => c.id === devo.category)?.color || 'gray'}-600 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1`}>
                            {categories.find(c => c.id === devo.category)?.icon || '✨'}
                            {categories.find(c => c.id === devo.category)?.name || 'Other'}
                          </span>
                          <span className="text-xs text-gray-500">{devo.timestamp}</span>
                        </div>
                        <h3 className="text-lg font-semibold text-gray-800 mb-2">{devo.question}</h3>
                        <button
                          onClick={() => setExpandedDevo(expandedDevo === devo.id ? null : devo.id)}
                          className="flex items-center gap-2 text-purple-600 hover:text-purple-700 font-medium"
                        >
                          {expandedDevo === devo.id ? (
                            <>
                              <ChevronUp size={18} />
                              Hide Details
                            </>
                          ) : (
                            <>
                              <ChevronDown size={18} />
                              View Full Devotional
                            </>
                          )}
                        </button>
                      </div>
                      <button
                        onClick={() => deleteDevotional(devo.id)}
                        className="text-red-500 hover:text-red-700 transition-colors"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>

                    {expandedDevo === devo.id && (
                      <div className="space-y-4 mt-4">
                        <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-4">
                          <p className="text-gray-800 mb-3">{devo.shortAnswer}</p>
                          <div className="bg-white rounded-lg p-3">
                            <p className="text-sm font-semibold text-purple-600 mb-1">{devo.scriptureReference} (ESV)</p>
                            <p className="text-gray-700 italic">{devo.scripture}</p>
                          </div>
                        </div>

                        <div className="prose max-w-none">
                          <p className="text-gray-700 leading-relaxed whitespace-pre-wrap text-sm">
                            {devo.devotional}
                          </p>
                        </div>

                        {devo.notes && (
                          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                            <p className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                              <MessageCircle size={16} />
                              Your Notes:
                            </p>
                            <p className="text-gray-700 text-sm whitespace-pre-wrap">{devo.notes}</p>
                          </div>
                        )}

                        <div className="pt-4 border-t border-gray-200">
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Update Notes:
                          </label>
                          <textarea
                            value={devo.notes}
                            onChange={(e) => updateNotes(devo.id, e.target.value)}
                            placeholder="Add your thoughts or reflections..."
                            className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg focus:border-purple-400 focus:ring focus:ring-purple-200 focus:outline-none resize-none text-sm"
                            rows="3"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="max-w-6xl mx-auto px-4 py-8 text-center text-gray-600 text-sm">
        <p>All scripture from the English Standard Version (ESV)</p>
        <p className="mt-1">May God's wisdom guide you in all things 🙏</p>
      </div>
    </div>
  );
}