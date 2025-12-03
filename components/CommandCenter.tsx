import React, { useEffect, useState } from 'react';
import { LineChart, Line, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import { Activity, Cpu, Wifi, ShieldCheck, Clock } from 'lucide-react';
import { SystemStats } from '../types';

const CommandCenter: React.FC = () => {
  const [data, setData] = useState<{ time: number; value: number }[]>([]);
  const [stats, setStats] = useState<SystemStats>({
    cpuLoad: 12,
    memoryUsage: 34,
    networkTraffic: 10,
    uptime: 99.99
  });
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
      
      // Simulate live data
      const newValue = Math.floor(Math.random() * 50) + 20;
      setData(prev => {
        const newData = [...prev, { time: Date.now(), value: newValue }];
        if (newData.length > 20) newData.shift();
        return newData;
      });

      setStats({
        cpuLoad: Math.floor(Math.random() * 30) + 10,
        memoryUsage: Math.floor(Math.random() * 20) + 30,
        networkTraffic: Math.floor(Math.random() * 100),
        uptime: 99.99
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const Card = ({ title, value, icon: Icon, children, className }: any) => (
    <div className={`
      relative group bg-black border border-[#333] p-4 flex flex-col justify-between overflow-hidden transition-all duration-200
      hover:border-[#00FF41] hover:shadow-[0_0_15px_rgba(0,255,65,0.1)]
      ${className}
    `}>
      <div className="flex justify-between items-start mb-2 opacity-50 group-hover:opacity-100 transition-opacity">
        <span className="text-xs font-bold uppercase tracking-widest text-[#00FF41]">{title}</span>
        {Icon && <Icon size={16} className="text-[#00FF41]" />}
      </div>
      
      {children ? children : (
        <div className="text-2xl md:text-4xl font-mono text-white group-hover:text-[#00FF41] transition-colors">
          {value}
        </div>
      )}
      
      {/* Corner accents */}
      <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#00FF41] opacity-0 group-hover:opacity-100 transition-opacity"></div>
      <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-[#00FF41] opacity-0 group-hover:opacity-100 transition-opacity"></div>
    </div>
  );

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 grid-rows-2 gap-4 h-full min-h-[300px] mb-8">
      {/* Network Traffic Graph - Spans 2 cols */}
      <Card title="NETWORK_TRAFFIC" className="col-span-2 row-span-2">
        <div className="h-[200px] w-full mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <XAxis dataKey="time" hide />
              <YAxis hide domain={[0, 100]} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#000', border: '1px solid #00FF41', color: '#00FF41' }}
                itemStyle={{ color: '#00FF41' }}
                labelStyle={{ display: 'none' }}
              />
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke="#00FF41" 
                strokeWidth={2} 
                dot={false}
                isAnimationActive={false} 
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="flex justify-between mt-2 text-xs text-[#666] font-mono">
            <span>IN: {stats.networkTraffic} MB/s</span>
            <span>OUT: {Math.floor(stats.networkTraffic * 0.8)} MB/s</span>
        </div>
      </Card>

      <Card title="CPU_LOAD" value={`${stats.cpuLoad}%`} icon={Cpu} />
      <Card title="MEM_USAGE" value={`${stats.memoryUsage}%`} icon={Activity} />
      <Card title="SECURITY" value="SECURE" icon={ShieldCheck} className="text-[#00FF41]" />
      <Card title="SYS_TIME" value={currentTime.toLocaleTimeString('en-US', { hour12: false })} icon={Clock} />
    </div>
  );
};

export default CommandCenter;
