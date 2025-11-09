import React, { useState } from 'react';
import { Phone, PhoneIncoming, PhoneOutgoing, Sparkles } from 'lucide-react';

export default function AIVoiceAssistant() {
  const [hoveredCard, setHoveredCard] = useState(null);
  
  // Replace these URLs with your actual links
  const inboundLink = "https://praninbound-2fxido.sandbox.livekit.io";
  const outboundLink = "https://pranoutcall-mjzmy0.sandbox.livekit.io";

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center p-4">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-700"></div>
      </div>

      <div className="relative z-10 max-w-6xl w-full">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center mb-6">
            <div className="p-4 bg-blue-500/20 rounded-2xl backdrop-blur-sm border border-blue-400/30">
              <Sparkles className="w-12 h-12 text-blue-400" />
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 tracking-tight">
            AI Voice Assistant
          </h1>
          <p className="text-xl text-blue-200 mb-2">
            Next-Generation Communication Platform
          </p>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Experience seamless AI-powered voice interactions. Choose your communication mode to get started.
          </p>
        </div>

        {/* Call Type Selection Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Inbound Call Card */}
          <a
            href={inboundLink}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => setHoveredCard('inbound')}
            onMouseLeave={() => setHoveredCard(null)}
            className="group relative"
          >
            <div className={`
              relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 
              backdrop-blur-xl rounded-3xl p-8 border transition-all duration-300
              ${hoveredCard === 'inbound' 
                ? 'border-blue-400/50 shadow-2xl shadow-blue-500/20 transform scale-105' 
                : 'border-slate-700/50 shadow-xl'}
            `}>
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent rounded-3xl"></div>
              
              <div className="relative z-10">
                <div className="flex items-center justify-center mb-6">
                  <div className={`
                    p-6 rounded-2xl transition-all duration-300
                    ${hoveredCard === 'inbound'
                      ? 'bg-blue-500 shadow-lg shadow-blue-500/50'
                      : 'bg-blue-500/20'}
                  `}>
                    <PhoneIncoming className="w-12 h-12 text-white" />
                  </div>
                </div>
                
                <h2 className="text-3xl font-bold text-white mb-4 text-center">
                  Inbound Calls
                </h2>
                
                <p className="text-slate-300 text-center mb-6 leading-relaxed">
                  Receive and manage incoming calls with AI-powered intelligence. 
                  Perfect for customer support and automated responses.
                </p>
                
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center text-slate-300">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
                    24/7 Automated Reception
                  </li>
                  <li className="flex items-center text-slate-300">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
                    Intelligent Call Routing
                  </li>
                  <li className="flex items-center text-slate-300">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
                    Real-time Transcription
                  </li>
                </ul>
                
                <div className={`
                  flex items-center justify-center gap-2 text-lg font-semibold
                  transition-all duration-300
                  ${hoveredCard === 'inbound' ? 'text-blue-400' : 'text-blue-300'}
                `}>
                  Start Inbound Demo
                  <Phone className="w-5 h-5" />
                </div>
              </div>
            </div>
          </a>

          {/* Outbound Call Card */}
          <a
            href={outboundLink}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => setHoveredCard('outbound')}
            onMouseLeave={() => setHoveredCard(null)}
            className="group relative"
          >
            <div className={`
              relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 
              backdrop-blur-xl rounded-3xl p-8 border transition-all duration-300
              ${hoveredCard === 'outbound' 
                ? 'border-purple-400/50 shadow-2xl shadow-purple-500/20 transform scale-105' 
                : 'border-slate-700/50 shadow-xl'}
            `}>
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent rounded-3xl"></div>
              
              <div className="relative z-10">
                <div className="flex items-center justify-center mb-6">
                  <div className={`
                    p-6 rounded-2xl transition-all duration-300
                    ${hoveredCard === 'outbound'
                      ? 'bg-purple-500 shadow-lg shadow-purple-500/50'
                      : 'bg-purple-500/20'}
                  `}>
                    <PhoneOutgoing className="w-12 h-12 text-white" />
                  </div>
                </div>
                
                <h2 className="text-3xl font-bold text-white mb-4 text-center">
                  Outbound Calls
                </h2>
                
                <p className="text-slate-300 text-center mb-6 leading-relaxed">
                  Initiate AI-driven outbound calls for sales, surveys, and 
                  proactive customer engagement.
                </p>
                
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center text-slate-300">
                    <div className="w-2 h-2 bg-purple-400 rounded-full mr-3"></div>
                    Automated Campaigns
                  </li>
                  <li className="flex items-center text-slate-300">
                    <div className="w-2 h-2 bg-purple-400 rounded-full mr-3"></div>
                    Personalized Interactions
                  </li>
                  <li className="flex items-center text-slate-300">
                    <div className="w-2 h-2 bg-purple-400 rounded-full mr-3"></div>
                    Performance Analytics
                  </li>
                </ul>
                
                <div className={`
                  flex items-center justify-center gap-2 text-lg font-semibold
                  transition-all duration-300
                  ${hoveredCard === 'outbound' ? 'text-purple-400' : 'text-purple-300'}
                `}>
                  Start Outbound Demo
                  <Phone className="w-5 h-5" />
                </div>
              </div>
            </div>
          </a>
        </div>

        {/* Footer Stats */}
        <div className="grid grid-cols-3 gap-6 mt-16 text-center">
          <div className="bg-slate-800/30 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50">
            <div className="text-3xl font-bold text-white mb-2">99.9%</div>
            <div className="text-slate-400 text-sm">Uptime</div>
          </div>
          <div className="bg-slate-800/30 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50">
            <div className="text-3xl font-bold text-white mb-2">&lt;100ms</div>
            <div className="text-slate-400 text-sm">Response Time</div>
          </div>
          <div className="bg-slate-800/30 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50">
            <div className="text-3xl font-bold text-white mb-2">24/7</div>
            <div className="text-slate-400 text-sm">Availability</div>
          </div>
        </div>
      </div>
    </div>
  );
}