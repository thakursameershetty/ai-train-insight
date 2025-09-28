import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

function RailwayControlBoard() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="font-mono bg-gradient-to-br from-slate-900 to-slate-800 text-green-400 p-5 overflow-x-auto">
      <div className="bg-slate-950 border-4 border-slate-600 rounded-lg p-5 shadow-2xl shadow-green-400/30">
        <div className="text-center text-yellow-400 text-2xl mb-5 drop-shadow-lg">
          VIJAYAWADA JUNCTION (BZA) - RAILWAY CONTROL BOARD
        </div>
        
        <div className="flex justify-between bg-black p-3 border-2 border-slate-600 mb-5 rounded">
          <span className="text-cyan-400">TIME: {currentTime.toTimeString().split(' ')[0]}</span>
          <span className="text-orange-400">WEATHER: CLEAR | TEMP: 28°C</span>
          <span className="text-green-400">POWER: NORMAL | SIGNALS: ACTIVE</span>
        </div>
        
        <svg width="1200" height="600" className="w-full">
          {/* Background grid */}
          <defs>
            <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#334155" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" opacity="0.3"/>
          
          {/* Main track infrastructure */}
          {/* Vijayawada main station */}
          <rect x="450" y="280" width="140" height="50" fill="#eab308" stroke="#dc2626" strokeWidth="3"/>
          <text x="520" y="305" fill="white" className="text-sm font-bold" textAnchor="middle">BZA MAIN</text>
          <text x="520" y="320" fill="white" className="text-xs" textAnchor="middle">PLATFORMS: 1-8</text>
          
          {/* Krishna Canal Junction */}
          <rect x="180" y="280" width="120" height="40" fill="#0ea5e9" stroke="#22c55e" strokeWidth="2"/>
          <text x="240" y="305" fill="white" className="text-sm font-bold" textAnchor="middle">KCC JUNCTION</text>
          
          {/* BZA Yard */}
          <rect x="750" y="280" width="120" height="40" fill="#ea580c" stroke="#22c55e" strokeWidth="2"/>
          <text x="810" y="305" fill="white" className="text-sm font-bold" textAnchor="middle">BZA YARD</text>
          
          {/* Signal Cabins */}
          <rect x="880" y="200" width="80" height="30" fill="#8b5cf6" stroke="#22c55e" strokeWidth="2"/>
          <text x="920" y="220" fill="white" className="text-sm font-bold" textAnchor="middle">N-CABIN</text>
          
          <rect x="880" y="360" width="80" height="30" fill="#8b5cf6" stroke="#22c55e" strokeWidth="2"/>
          <text x="920" y="380" fill="white" className="text-sm font-bold" textAnchor="middle">S-CABIN</text>
          
          {/* Main line tracks */}
          <line x1="300" y1="300" x2="450" y2="300" stroke="#22c55e" strokeWidth="4"/>
          <line x1="590" y1="300" x2="750" y2="300" stroke="#22c55e" strokeWidth="4"/>
          <line x1="870" y1="300" x2="1000" y2="300" stroke="#22c55e" strokeWidth="4"/>
          
          {/* Branch lines from KCC */}
          <line x1="200" y1="280" x2="140" y2="200" stroke="#f59e0b" strokeWidth="4"/>
          <line x1="200" y1="320" x2="140" y2="400" stroke="#f59e0b" strokeWidth="4"/>
          
          {/* Branch lines from Yard */}
          <line x1="850" y1="290" x2="880" y2="215" stroke="#f59e0b" strokeWidth="4"/>
          <line x1="850" y1="310" x2="880" y2="375" stroke="#f59e0b" strokeWidth="4"/>
          
          {/* Yard internal tracks */}
          <line x1="870" y1="215" x2="1000" y2="215" stroke="#22c55e" strokeWidth="4"/>
          <line x1="870" y1="375" x2="1000" y2="375" stroke="#22c55e" strokeWidth="4"/>
          <line x1="880" y1="375" x2="950" y2="450" stroke="#f59e0b" strokeWidth="4"/>
          
          {/* Signal lights with unique colors */}
          <circle cx="320" cy="290" r="6" fill="#22c55e" className="animate-pulse"/>
          <text x="320" y="275" fill="#22c55e" className="text-xs font-bold" textAnchor="middle">GO</text>
          
          <circle cx="430" cy="290" r="6" fill="#22c55e"/>
          <text x="430" y="275" fill="#22c55e" className="text-xs font-bold" textAnchor="middle">CLEAR</text>
          
          <circle cx="610" cy="290" r="6" fill="#eab308"/>
          <text x="610" y="275" fill="#eab308" className="text-xs font-bold" textAnchor="middle">CAUTION</text>
          
          <circle cx="730" cy="290" r="6" fill="#22c55e"/>
          <text x="730" y="275" fill="#22c55e" className="text-xs font-bold" textAnchor="middle">PROCEED</text>
          
          <circle cx="160" cy="190" r="6" fill="#22c55e"/>
          <text x="160" y="175" fill="#22c55e" className="text-xs font-bold" textAnchor="middle">OPEN</text>
          
          <circle cx="160" cy="410" r="6" fill="#dc2626" className="animate-pulse"/>
          <text x="160" y="425" fill="#dc2626" className="text-xs font-bold" textAnchor="middle">STOP</text>
          
          <circle cx="1000" cy="205" r="6" fill="#22c55e"/>
          <text x="1000" y="190" fill="#22c55e" className="text-xs font-bold" textAnchor="middle">CLEAR</text>
          
          <circle cx="1000" cy="385" r="6" fill="#eab308"/>
          <text x="1000" y="400" fill="#eab308" className="text-xs font-bold" textAnchor="middle">SLOW</text>
          
          {/* Train indicators */}
          {/* Train 1: On main line */}
          <rect x="360" y="295" width="30" height="10" fill="#22c55e"/>
          <text x="375" y="288" fill="white" className="text-xs font-bold" textAnchor="middle">17643</text>
          <text x="375" y="315" fill="white" className="text-xs" textAnchor="middle">KCG-BZA EXP</text>
          <text x="375" y="325" fill="white" className="text-xs" textAnchor="middle">ON TIME</text>
          
          {/* Train 2: At platform */}
          <rect x="480" y="340" width="35" height="10" fill="#ef4444"/>
          <text x="497" y="333" fill="white" className="text-xs font-bold" textAnchor="middle">12759</text>
          <text x="497" y="360" fill="white" className="text-xs" textAnchor="middle">CHARMINAR EXP</text>
          <text x="497" y="370" fill="white" className="text-xs" textAnchor="middle">AT PLATFORM</text>
          
          {/* Train 3: Delayed */}
          <rect x="680" y="295" width="30" height="10" fill="#f59e0b" className="animate-pulse"/>
          <text x="695" y="288" fill="white" className="text-xs font-bold" textAnchor="middle">12801</text>
          <text x="695" y="315" fill="white" className="text-xs" textAnchor="middle">PURUSHOTTAM</text>
          <text x="695" y="325" fill="white" className="text-xs" textAnchor="middle">DELAYED 25M</text>
          
          {/* Train 4: Approaching */}
          <rect x="120" y="405" width="25" height="10" fill="#22c55e"/>
          <text x="132" y="398" fill="white" className="text-xs font-bold" textAnchor="middle">12603</text>
          <text x="132" y="425" fill="white" className="text-xs" textAnchor="middle">HYB-CHN EXP</text>
          <text x="132" y="435" fill="white" className="text-xs" textAnchor="middle">APPROACHING</text>
          
          {/* Train 5: Moving to Yard */}
          <rect x="620" y="295" width="25" height="10" fill="#0ea5e9"/>
          <text x="632" y="288" fill="white" className="text-xs font-bold" textAnchor="middle">18464</text>
          <text x="632" y="315" fill="white" className="text-xs" textAnchor="middle">PRASANTHI EXP</text>
          <text x="632" y="325" fill="white" className="text-xs" textAnchor="middle">TO YARD</text>
          
          {/* Train 6: Outbound */}
          <rect x="940" y="375" width="25" height="10" fill="#22c55e"/>
          <text x="952" y="368" fill="white" className="text-xs font-bold" textAnchor="middle">12616</text>
          <text x="952" y="395" fill="white" className="text-xs" textAnchor="middle">GT EXPRESS</text>
          <text x="952" y="405" fill="white" className="text-xs" textAnchor="middle">DEPARTING</text>
          
          {/* Route labels with colored backgrounds */}
          <rect x="80" y="175" width="60" height="20" fill="#0ea5e9" rx="3"/>
          <text x="110" y="188" fill="white" className="text-sm font-bold" textAnchor="middle">← GUNTUR</text>
          
          <rect x="80" y="385" width="60" height="20" fill="#dc2626" rx="3"/>
          <text x="110" y="398" fill="white" className="text-sm font-bold" textAnchor="middle">← CHENNAI</text>
          
          <rect x="1010" y="200" width="80" height="20" fill="#22c55e" rx="3"/>
          <text x="1050" y="213" fill="white" className="text-sm font-bold" textAnchor="middle">SECUNDERABAD →</text>
          
          <rect x="1010" y="370" width="60" height="20" fill="#8b5cf6" rx="3"/>
          <text x="1040" y="383" fill="white" className="text-sm font-bold" textAnchor="middle">HOWRAH →</text>
          
          <rect x="950" y="460" width="60" height="20" fill="#f59e0b" rx="3"/>
          <text x="980" y="473" fill="white" className="text-sm font-bold" textAnchor="middle">GUDIVADA →</text>
          
          <rect x="1010" y="295" width="50" height="20" fill="#ea580c" rx="3"/>
          <text x="1035" y="308" fill="white" className="text-sm font-bold" textAnchor="middle">DELHI →</text>
          
          {/* Platform occupancy indicators with backgrounds */}
          <rect x="440" y="240" width="200" height="15" fill="#000" opacity="0.8" rx="2"/>
          <text x="450" y="252" fill="#22c55e" className="text-xs font-bold">PF-1: 12759 CHARMINAR EXP</text>
          
          <rect x="440" y="225" width="120" height="15" fill="#000" opacity="0.8" rx="2"/>
          <text x="450" y="237" fill="#10b981" className="text-xs font-bold">PF-2: CLEAR</text>
          
          <rect x="440" y="210" width="160" height="15" fill="#000" opacity="0.8" rx="2"/>
          <text x="450" y="222" fill="#f59e0b" className="text-xs font-bold">PF-3: 17643 ARRIVING</text>
          <rect x="440" y="340" width="200" height="15" fill="#000" opacity="0.8" rx="2"/>
          <text x="450" y="352" fill="#dc2626" className="text-xs font-bold">PF-6: 12801 DELAYED 25MIN</text>
          
          <rect x="440" y="355" width="180" height="15" fill="#000" opacity="0.8" rx="2"/>
          <text x="450" y="367" fill="#0ea5e9" className="text-xs font-bold">PF-7: 12603 EXPECTED 15:20</text>
          
          <rect x="440" y="370" width="160" height="15" fill="#000" opacity="0.8" rx="2"/>
          <text x="450" y="382" fill="#8b5cf6" className="text-xs font-bold">PF-8: MAINTENANCE</text>
          
          {/* Emergency indicators with distinct styling */}
          <rect x="40" y="540" width="300" height="20" fill="#dc2626" opacity="0.9" rx="3"/>
          <text x="50" y="553" fill="white" className="font-bold animate-pulse">⚠ TRACK MAINTENANCE: KM 247-248</text>
          
          <rect x="390" y="540" width="220" height="20" fill="#f59e0b" opacity="0.9" rx="3"/>
          <text x="400" y="553" fill="white" className="font-bold">● SPEED RESTRICTION: 30 KMPH</text>
          
          <rect x="790" y="540" width="200" height="20" fill="#22c55e" opacity="0.9" rx="3"/>
          <text x="800" y="553" fill="white" className="font-bold">● ALL SYSTEMS OPERATIONAL</text>
        </svg>
        
        <div className="bg-black border border-slate-600 p-2 mt-5 rounded">
          <strong>LIVE TRAIN STATUS:</strong><br/>
          <span className="text-green-400">17643 KCG-BZA EXP: ON TIME, ARRIVING PF-3</span><br/>
          <span className="text-red-400">12759 CHARMINAR EXP: AT PLATFORM PF-1</span><br/>
          <span className="text-orange-400">12801 PURUSHOTTAM EXP: DELAYED 25 MIN, SIGNAL WAIT</span><br/>
          <span className="text-green-400">12603 HYB-CHN EXP: ON TIME, EXPECTED 15:20</span><br/>
        </div>
      </div>
    </div>
  );
}

export default function VijayawadaRailwayMap() {
  return (
    <div className="w-full h-full">
      <RailwayControlBoard />
    </div>
  );
}