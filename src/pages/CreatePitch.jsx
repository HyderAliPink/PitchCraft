import React, { useContext, useState, useRef, useEffect } from "react";
import { model } from "../services/geminiService";
import { db, doc, collection, addDoc, serverTimestamp } from "../config/firebase";
import authContext from "../context/AuthContext";
import {
  AiFillRocket,
  AiFillBulb,
  AiFillStar,
  AiFillThunderbolt,
  AiFillCode,
  AiFillEye,
  AiFillSave,
  AiOutlineCopy,
  AiOutlineCheck
} from "react-icons/ai";
import {
  FaUsers,
  FaLightbulb,
  FaCode,
  FaEye,
  FaSpinner,
  FaRegCopy
} from "react-icons/fa";
import { message } from 'antd';

function CreatePitch() {
  const currentUser = useContext(authContext);
  const textareaRef = useRef(null);
  const iframeRef = useRef(null);

  // States
  const [idea, setIdea] = useState("");
  const [loading, setLoading] = useState(false);
  const [names, setNames] = useState("");
  const [pitch, setPitch] = useState("");
  const [audience, setAudience] = useState("");
  const [htmlCode, setHtmlCode] = useState("");
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("preview");
  const [copiedSections, setCopiedSections] = useState({});

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
    }
  }, [idea]);

  // Fix HTML code to prevent navigation issues
  const fixHtmlCode = (html) => {
    // Add base tag to prevent relative URL issues
    const baseTag = '<base target="_blank" />';
    
    // Disable all links and buttons
    let fixedHtml = html
      // Replace href="#" with javascript:void(0)
      .replace(/href=["']#["']/g, 'href="javascript:void(0)"')
      .replace(/href=["']#["']/g, 'href="javascript:void(0)"')
      
      // Add onclick prevention to all links
      .replace(/<a /g, '<a onclick="return false;" ')
      
      // Add onclick prevention to all buttons
      .replace(/<button /g, '<button onclick="return false;" ')
      
      // Disable form submissions
      .replace(/<form /g, '<form onsubmit="return false;" ')
      
      // Insert base tag after head opening or create head if doesn't exist
      .replace(/<head>/, `<head>${baseTag}`);
    
    // If no head tag exists, wrap the content properly
    if (!fixedHtml.includes('<head>')) {
      fixedHtml = `<!DOCTYPE html><html><head>${baseTag}<style>
        /* Additional safety styles */
        a { cursor: default; }
        button { cursor: default; }
        form { pointer-events: none; }
        * { 
          -webkit-user-select: none;
          -moz-user-select: none;
          -ms-user-select: none;
          user-select: none;
        }
      </style></head><body>${fixedHtml}</body></html>`;
    }
    
    return fixedHtml;
  };

  // Helper function for parsing XML tags
  const parseSection = (text, tagName) => {
    try {
      const regex = new RegExp(`<${tagName}>(.*?)</${tagName}>`, "s");
      const match = text.match(regex);
      return match ? match[1].trim() : "";
    } catch (e) {
      console.error(`Error parsing ${tagName}:`, e);
      return `Error parsing section: ${tagName}`;
    }
  };

  // Copy to clipboard function
  const copyToClipboard = async (text, section) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedSections(prev => ({ ...prev, [section]: true }));
      message.success(`Copied to clipboard!`);
      setTimeout(() => {
        setCopiedSections(prev => ({ ...prev, [section]: false }));
      }, 2000);
    } catch (err) {
      message.error('Failed to copy text');
    }
  };

  // Generate pitch data from Gemini
  const generatePitchData = async (idea) => {
    const prompt = `
You are an expert startup strategist.
Given a business idea, perform these 4 tasks.
Return EACH task's content inside its own unique XML tag.

<NAMES_SECTION>
1. Generate 3 creative startup name ideas with taglines.
Format each as:
• Name: [Startup Name]
  Tagline: [Catchy tagline]
  Why it works: [Brief explanation]
</NAMES_SECTION>

<PITCH_SECTION>
2. Write a compelling elevator pitch and clear problem/solution statement.
Structure it as:
🎯 The Problem: [Describe the problem]
💡 Our Solution: [Describe your solution]
🚀 The Vision: [Long-term vision]
</PITCH_SECTION>

<AUDIENCE_SECTION>
3. Define the target audience and unique value proposition.
Structure it as:
🎯 Target Audience: [Primary, Secondary, etc.]
💰 Value Proposition: [Clear value statement]
🎖️ Competitive Edge: [What makes it unique]
</AUDIENCE_SECTION>

<HTML_SECTION>
4. Create a complete landing page using plain HTML and internal CSS.
Make it modern, responsive, and visually appealing.
IMPORTANT: For all links, use href="javascript:void(0)" instead of "#"
Do NOT wrap the HTML code inside markdown or triple backticks. 
Return ONLY raw HTML content inside this tag.
</HTML_SECTION>

Business Idea: "${idea}"
`;

    const response = await model.generateContent(prompt);
    const text = await response.response.text();

    console.log("Raw Gemini Response:", text);

    const rawHtmlCode = parseSection(text, "HTML_SECTION");
    const fixedHtmlCode = fixHtmlCode(rawHtmlCode);

    return {
      names: parseSection(text, "NAMES_SECTION"),
      pitch: parseSection(text, "PITCH_SECTION"),
      audience: parseSection(text, "AUDIENCE_SECTION"),
      htmlCode: fixedHtmlCode,
    };
  };

  // Save pitch to Firestore
  const saveToFirestore = async (uid, data) => {
    const userRef = doc(db, "pitches", uid);
    await addDoc(collection(userRef, "user_pitches"), {
      ...data,
      idea,
      createdAt: serverTimestamp(),
      uid,
    });
  };

  // Main handler
  const handleGenerate = async () => {
    if (!idea.trim()) {
      message.warning("Please enter your business idea first!");
      return;
    }

    if (!currentUser || !currentUser.uid) {
      message.warning("Please log in to generate pitches!");
      return;
    }

    setLoading(true);
    setError("");
    setNames("");
    setPitch("");
    setAudience("");
    setHtmlCode("");

    try {
      const result = await generatePitchData(idea);

      // Update UI
      setNames(result.names);
      setPitch(result.pitch);
      setAudience(result.audience);
      setHtmlCode(result.htmlCode);

      // Save to Firestore
      await saveToFirestore(currentUser.uid, result);
      message.success("Pitch generated and saved successfully! 🎉");
      setIdea("")
    } catch (err) {
      console.error("Gemini or Firestore Error:", err);
      setError(`Error: ${err.message}`);
      message.error("Error generating pitch. Please try again.");
    }

    setLoading(false);
  };

  // Handle iframe load
  const handleIframeLoad = () => {
    if (iframeRef.current) {
      try {
        const iframeDoc = iframeRef.current.contentDocument || iframeRef.current.contentWindow.document;
        
        // Add additional safety measures
        const links = iframeDoc.getElementsByTagName('a');
        for (let link of links) {
          link.href = 'javascript:void(0)';
          link.onclick = (e) => e.preventDefault();
          link.style.cursor = 'default';
        }

        const buttons = iframeDoc.getElementsByTagName('button');
        for (let button of buttons) {
          button.onclick = (e) => e.preventDefault();
        }

        const forms = iframeDoc.getElementsByTagName('form');
        for (let form of forms) {
          form.onsubmit = (e) => e.preventDefault();
        }

      } catch (error) {
        console.log('Safety measures applied to iframe');
      }
    }
  };

  // Guard for null context
  if (!currentUser) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="text-center">
          <FaSpinner className="text-4xl text-cyan-400 animate-spin mx-auto mb-4" />
          <p className="text-xl text-white">Loading user...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-60 -left-40 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 right-1/3 w-96 h-96 bg-pink-600/20 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header Section with Glassmorphism */}
        <div className="text-center mb-16">
          <div className="inline-block mb-8 relative">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 rounded-full blur-xl opacity-75 animate-pulse"></div>
            <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-full border border-gray-700">
              <AiFillRocket className="text-6xl text-transparent bg-gradient-to-br from-cyan-400 to-pink-500 bg-clip-text" style={{WebkitBackgroundClip: 'text'}} />
            </div>
          </div>

          <h1 className="text-6xl md:text-7xl font-black mb-6">
            <span className="text-transparent bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500 bg-clip-text" style={{WebkitBackgroundClip: 'text'}}>
              PitchCraft
            </span>
            <span className="text-gray-300"> Studio</span>
          </h1>

          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed font-light">
            Harness the power of AI to transform raw ideas into compelling pitches. Names, strategies, insights, and code—all in one place.
          </p>

          {/* Stats Bar */}
          <div className="flex justify-center gap-8 mt-8 flex-wrap">
            <div className="text-center">
              <div className="text-3xl font-bold text-transparent bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text" style={{WebkitBackgroundClip: 'text'}}>AI</div>
              <div className="text-xs text-gray-500 uppercase tracking-wider">Powered</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-transparent bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text" style={{WebkitBackgroundClip: 'text'}}>4</div>
              <div className="text-xs text-gray-500 uppercase tracking-wider">Modules</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-transparent bg-gradient-to-r from-pink-400 to-rose-500 bg-clip-text" style={{WebkitBackgroundClip: 'text'}}>∞</div>
              <div className="text-xs text-gray-500 uppercase tracking-wider">Possibilities</div>
            </div>
          </div>
        </div>

        {/* Input Section - Dark Glassmorphism */}
        <div className="mb-16">
          <div className="bg-gray-900/50 backdrop-blur-xl rounded-3xl border border-gray-800 p-8 shadow-2xl max-w-5xl mx-auto hover:border-gray-700 transition-all duration-300">
            <div className="flex items-center mb-8 gap-4">
              <div className="bg-gradient-to-br from-yellow-500 to-orange-500 p-4 rounded-2xl shadow-lg shadow-yellow-500/50">
                <AiFillBulb className="text-3xl text-white" />
              </div>
              <div className="flex-1">
                <h2 className="text-3xl font-bold text-white mb-1">Your Vision</h2>
                <p className="text-gray-400 text-sm">Describe your startup idea and let AI do the rest</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-4 flex items-center gap-2">
                  <span>What's your big idea?</span>
                  <span className="text-pink-500">*</span>
                </label>
                <textarea
                  ref={textareaRef}
                  rows={5}
                  placeholder="Tell us about your startup... What problem does it solve? Who is it for? What makes it special?

Example: An AI-powered personal finance app for Gen-Z students that gamifies budgeting, savings goals, and investment learning through interactive challenges and rewards."
                  value={idea}
                  onChange={(e) => setIdea(e.target.value)}
                  className="w-full p-6 text-lg bg-gray-800/50 border-2 border-gray-700 rounded-2xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 resize-none transition-all duration-300 text-white placeholder-gray-500 backdrop-blur-sm"
                  style={{ minHeight: '160px' }}
                />
                <div className="flex justify-between text-sm mt-3">
                  <span className="text-gray-500 flex items-center gap-2">
                    <AiFillBulb className="text-yellow-500" />
                    The more detail, the better the output
                  </span>
                  <span className={`font-mono ${idea.length > 450 ? 'text-yellow-500' : 'text-gray-500'}`}>
                    {idea.length}/500
                  </span>
                </div>
              </div>

              <button
                onClick={handleGenerate}
                disabled={loading || !idea.trim()}
                className={`w-full py-6 px-8 text-white font-bold text-lg rounded-2xl transition-all duration-300 flex items-center justify-center gap-3 group relative overflow-hidden ${
                  loading || !idea.trim()
                    ? 'bg-gray-700 cursor-not-allowed opacity-50'
                    : 'bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 hover:shadow-2xl hover:shadow-purple-500/50 transform hover:scale-[1.02]'
                }`}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                {loading ? (
                  <>
                    <FaSpinner className="animate-spin text-2xl relative z-10" />
                    <span className="relative z-10">Crafting Your Pitch...</span>
                  </>
                ) : (
                  <>
                    <AiFillThunderbolt className="text-2xl group-hover:rotate-12 transition-transform relative z-10" />
                    <span className="relative z-10">Generate Complete Pitch</span>
                    <AiFillThunderbolt className="text-2xl group-hover:-rotate-12 transition-transform relative z-10" />
                  </>
                )}
              </button>

              <div className="text-center space-y-3">
                <div className="flex justify-center items-center gap-2 text-sm text-gray-400">
                  <div className="h-px w-12 bg-gradient-to-r from-transparent to-gray-700"></div>
                  <span className="text-transparent bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text font-semibold" style={{WebkitBackgroundClip: 'text'}}>Powered by Gemini AI</span>
                  <div className="h-px w-12 bg-gradient-to-l from-transparent to-gray-700"></div>
                </div>
                <div className="flex justify-center gap-6 text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <AiFillStar className="text-cyan-400" /> Names
                  </span>
                  <span className="flex items-center gap-1">
                    <AiFillRocket className="text-purple-400" /> Strategy
                  </span>
                  <span className="flex items-center gap-1">
                    <FaUsers className="text-pink-400" /> Audience
                  </span>
                  <span className="flex items-center gap-1">
                    <AiFillCode className="text-green-400" /> Code
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Results Section - Full width below input */}
        <div className="space-y-6">
          {/* Error Message */}
          {error && (
            <div className="bg-red-900/20 backdrop-blur-xl border border-red-500/50 rounded-2xl p-6 animate-pulse">
              <div className="flex items-center text-red-400">
                <div className="bg-red-500/20 p-3 rounded-xl mr-4">
                  <AiFillStar className="text-2xl" />
                </div>
                <div>
                  <p className="font-bold text-lg text-red-300">Error Occurred</p>
                  <p className="text-sm text-red-400/80 mt-1">{error}</p>
                </div>
              </div>
            </div>
          )}

          {/* Startup Names Section */}
          {names && (
            <div className="bg-gray-900/50 backdrop-blur-xl rounded-2xl border border-gray-800 overflow-hidden">
              <div className="bg-gradient-to-r from-cyan-600 to-blue-600 p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <AiFillStar className="text-2xl text-white" />
                  <h2 className="text-xl font-bold text-white">Names</h2>
                </div>
                <button
                  onClick={() => copyToClipboard(names, 'names')}
                  className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 text-white rounded-lg text-sm transition-all duration-200"
                >
                  {copiedSections.names ? <AiOutlineCheck /> : <AiOutlineCopy />}
                  Copy
                </button>
              </div>
              <div className="p-6">
                <div className="whitespace-pre-wrap text-gray-200 text-base">{names}</div>
              </div>
            </div>
          )}

          {/* Elevator Pitch Section */}
          {pitch && (
            <div className="bg-gray-900/50 backdrop-blur-xl rounded-2xl border border-gray-800 overflow-hidden">
              <div className="bg-gradient-to-r from-purple-600 to-fuchsia-600 p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <AiFillRocket className="text-2xl text-white" />
                  <h2 className="text-xl font-bold text-white">Strategy</h2>
                </div>
                <button
                  onClick={() => copyToClipboard(pitch, 'pitch')}
                  className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 text-white rounded-lg text-sm transition-all duration-200"
                >
                  {copiedSections.pitch ? <AiOutlineCheck /> : <AiOutlineCopy />}
                  Copy
                </button>
              </div>
              <div className="p-6">
                <div className="whitespace-pre-wrap text-gray-200 text-base">{pitch}</div>
              </div>
            </div>
          )}

          {/* Target Audience Section */}
          {audience && (
            <div className="bg-gray-900/50 backdrop-blur-xl rounded-2xl border border-gray-800 overflow-hidden">
              <div className="bg-gradient-to-r from-pink-600 to-rose-600 p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <FaUsers className="text-2xl text-white" />
                  <h2 className="text-xl font-bold text-white">Audience</h2>
                </div>
                <button
                  onClick={() => copyToClipboard(audience, 'audience')}
                  className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 text-white rounded-lg text-sm transition-all duration-200"
                >
                  {copiedSections.audience ? <AiOutlineCheck /> : <AiOutlineCopy />}
                  Copy
                </button>
              </div>
              <div className="p-6">
                <div className="whitespace-pre-wrap text-gray-200 text-base">{audience}</div>
              </div>
            </div>
          )}

          {/* Website Code & Preview Section */}
          {htmlCode && (
            <div className="bg-gray-900/50 backdrop-blur-xl rounded-2xl border border-gray-800 overflow-hidden">
              <div className="bg-gradient-to-r from-green-600 to-emerald-600 p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <AiFillCode className="text-2xl text-white" />
                  <h2 className="text-xl font-bold text-white">Website Code</h2>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setActiveTab("preview")}
                    className={`px-3 py-1.5 rounded-lg text-sm transition-all duration-200 ${
                      activeTab === "preview" ? "bg-white/30 text-white" : "bg-white/10 text-white/70 hover:bg-white/20"
                    }`}
                  >
                    <AiFillEye className="inline mr-1" />
                    Preview
                  </button>
                  <button
                    onClick={() => setActiveTab("code")}
                    className={`px-3 py-1.5 rounded-lg text-sm transition-all duration-200 ${
                      activeTab === "code" ? "bg-white/30 text-white" : "bg-white/10 text-white/70 hover:bg-white/20"
                    }`}
                  >
                    <FaCode className="inline mr-1" />
                    Code
                  </button>
                </div>
              </div>

              <div className="p-6">
                {activeTab === "preview" && (
                  <div className="border border-gray-700 rounded-xl overflow-hidden">
                    <iframe
                      ref={iframeRef}
                      srcDoc={htmlCode}
                      title="Preview"
                      className="w-full h-96 bg-white"
                      sandbox="allow-same-origin allow-forms allow-popups allow-scripts"
                      onLoad={handleIframeLoad}
                    />
                  </div>
                )}

                {activeTab === "code" && (
                  <div>
                    <div className="bg-black/50 border border-gray-800 rounded-xl p-4 overflow-x-auto max-h-96">
                      <pre className="text-green-400 text-xs whitespace-pre-wrap font-mono">{htmlCode}</pre>
                    </div>
                    <button
                      onClick={() => copyToClipboard(htmlCode, 'html')}
                      className="mt-4 flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-500 text-white rounded-lg text-sm transition-all duration-200"
                    >
                      {copiedSections.html ? <AiOutlineCheck /> : <FaRegCopy />}
                      {copiedSections.html ? 'Copied!' : 'Copy Code'}
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Empty State */}
          {!names && !pitch && !audience && !htmlCode && !loading && (
            <div className="bg-gray-900/30 backdrop-blur-xl rounded-3xl border border-gray-800 p-20 text-center transition-all duration-300 hover:border-gray-700">
              <div className="flex justify-center mb-10">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-3xl blur-2xl opacity-50 animate-pulse"></div>
                  <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 p-10 rounded-3xl border border-gray-700">
                    <FaLightbulb className="text-6xl text-transparent bg-gradient-to-br from-yellow-400 to-orange-500 bg-clip-text" style={{WebkitBackgroundClip: 'text'}} />
                  </div>
                </div>
              </div>
              <h3 className="text-4xl font-black text-white mb-4">
                Your Journey Starts Here
              </h3>
              <p className="text-gray-400 max-w-2xl mx-auto mb-12 text-lg leading-relaxed font-light">
                Describe your startup vision in the box above. Our AI will craft everything you need—from brand names to a complete landing page—in seconds.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="flex flex-col items-center p-6 bg-gradient-to-br from-cyan-900/20 to-cyan-800/10 rounded-2xl border border-cyan-800/30 hover:border-cyan-700/50 transition-all duration-300">
                  <div className="bg-gradient-to-br from-cyan-500 to-blue-600 p-3 rounded-xl mb-4 shadow-lg shadow-cyan-500/30">
                    <AiFillStar className="text-3xl text-white" />
                  </div>
                  <span className="font-bold text-white text-lg">Names</span>
                  <span className="text-gray-400 text-sm mt-1">Brand identities</span>
                </div>
                <div className="flex flex-col items-center p-6 bg-gradient-to-br from-purple-900/20 to-purple-800/10 rounded-2xl border border-purple-800/30 hover:border-purple-700/50 transition-all duration-300">
                  <div className="bg-gradient-to-br from-purple-500 to-fuchsia-600 p-3 rounded-xl mb-4 shadow-lg shadow-purple-500/30">
                    <AiFillRocket className="text-3xl text-white" />
                  </div>
                  <span className="font-bold text-white text-lg">Strategy</span>
                  <span className="text-gray-400 text-sm mt-1">Elevator pitch</span>
                </div>
                <div className="flex flex-col items-center p-6 bg-gradient-to-br from-pink-900/20 to-pink-800/10 rounded-2xl border border-pink-800/30 hover:border-pink-700/50 transition-all duration-300">
                  <div className="bg-gradient-to-br from-pink-500 to-rose-600 p-3 rounded-xl mb-4 shadow-lg shadow-pink-500/30">
                    <FaUsers className="text-3xl text-white" />
                  </div>
                  <span className="font-bold text-white text-lg">Audience</span>
                  <span className="text-gray-400 text-sm mt-1">Market insights</span>
                </div>
                <div className="flex flex-col items-center p-6 bg-gradient-to-br from-green-900/20 to-green-800/10 rounded-2xl border border-green-800/30 hover:border-green-700/50 transition-all duration-300">
                  <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-3 rounded-xl mb-4 shadow-lg shadow-green-500/30">
                    <AiFillCode className="text-3xl text-white" />
                  </div>
                  <span className="font-bold text-white text-lg">Code</span>
                  <span className="text-gray-400 text-sm mt-1">Full website</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CreatePitch;