"use client";

import { useState } from "react";
import Image from "next/image";
import { Dataset, CallData } from "@/lib/types";
import { sampleData } from "@/lib/sampleData";
import { hospitalitySchema } from "@/lib/schema";
import Ajv2020 from "ajv/dist/2020";
import addFormats from "ajv-formats";
import { UploadCloud, FileJson, Activity, Clock, AlertTriangle, Users, PhoneCall, ChevronRight, X, Search, Filter, Moon, Sun, Calendar, Zap } from "lucide-react";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { motion, AnimatePresence } from "motion/react";
import { useTheme } from "@/components/ThemeProvider";

const ajv = new Ajv2020({ allErrors: true });
addFormats(ajv);
const validateSchema = ajv.compile(hospitalitySchema);

const COLORS = ["#10b981", "#3b82f6", "#f59e0b", "#ef4444", "#8b5cf6", "#64748b"];

export default function Home() {
  const { theme, setTheme } = useTheme();
  const [data, setData] = useState<Dataset | null>(null);
  const [selectedCall, setSelectedCall] = useState<CallData | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [selectedTypes, setSelectedTypes] = useState<Set<string>>(new Set());
  const [selectedDepts, setSelectedDepts] = useState<Set<string>>(new Set());
  const [selectedStatuses, setSelectedStatuses] = useState<Set<string>>(new Set());
  const [selectedIntents, setSelectedIntents] = useState<Set<string>>(new Set());
  const [selectedSentiments, setSelectedSentiments] = useState<Set<string>>(new Set());

  const toggleSet = (set: Set<string>, value: string) => {
    const newSet = new Set(set);
    if (newSet.has(value)) newSet.delete(value);
    else newSet.add(value);
    return newSet;
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const json = JSON.parse(event.target?.result as string);
        
        const valid = validateSchema(json);
        if (!valid) {
          console.error("Schema validation errors:", validateSchema.errors);
          const errorDetails = validateSchema.errors?.map(err => `${err.instancePath}: ${err.message}`).join('\n');
          alert("Invalid Dataset Schema:\n" + errorDetails);
          return;
        }

        setData(json as unknown as Dataset);
      } catch (error) {
        alert("Invalid JSON file format");
      }
    };
    reader.readAsText(file);
  };

  const loadSampleData = () => {
    setData(sampleData as Dataset);
  };

  if (!data) {
    return (
      <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image 
            src="https://picsum.photos/seed/hotel/1920/1080"
            alt="Hotel Background"
            fill
            className="object-cover"
            priority
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-slate-900/20 backdrop-blur-[2px]" />
        </div>

        {/* Landing Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 max-w-md w-full bg-white rounded-2xl shadow-2xl p-10 text-center mx-4"
        >
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-sm">
            <Activity className="w-8 h-8" />
          </div>
          
          <h1 className="text-3xl font-bold text-slate-900 mb-4 tracking-tight">Hotel Call Insights Dashboard</h1>
          <p className="text-slate-500 mb-10 leading-relaxed">
            Upload your hotel call dataset to generate insights, or load the sample data to explore the dashboard.
          </p>
          
          <div className="space-y-5">
            <label className="flex items-center justify-center w-full px-6 py-4 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded-xl cursor-pointer transition-all duration-200 font-semibold shadow-sm group">
              <UploadCloud className="w-5 h-5 mr-3 group-hover:scale-110 transition-transform" />
              Upload JSON Data
              <input type="file" accept=".json" className="hidden" onChange={handleFileUpload} />
            </label>
            
            <div className="relative flex items-center py-2">
              <div className="flex-grow border-t border-slate-100"></div>
              <span className="flex-shrink-0 mx-4 text-slate-300 text-xs font-bold uppercase tracking-widest">or</span>
              <div className="flex-grow border-t border-slate-100"></div>
            </div>
            
            <button 
              onClick={loadSampleData}
              className="flex items-center justify-center w-full px-6 py-4 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300 rounded-xl transition-all duration-200 font-semibold shadow-sm group"
            >
              <FileJson className="w-5 h-5 mr-3 text-slate-400 group-hover:scale-110 transition-transform" />
              Load Sample Dataset
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  // Calculate Metrics
  const totalCalls = data.calls.length;
  const avgResolutionTime = Math.round(
    data.calls.reduce((acc, call) => {
      const end = new Date(call.pbx.cdr.call_end).getTime();
      const start = new Date(call.pbx.cdr.answer_time || call.pbx.cdr.call_start).getTime();
      const duration = Math.max(0, (end - start) / 1000);
      return acc + duration;
    }, 0) / (totalCalls || 1)
  );
  const escalatedCalls = data.calls.filter(c => c.insights_report.dashboard_metrics?.escalated).length;
  const escalationRate = Math.round((escalatedCalls / (totalCalls || 1)) * 100);
  
  const frictionScores = data.calls
    .map(c => c.insights_report.dashboard_metrics?.friction_score)
    .filter((s): s is number => s !== undefined);
  const avgFrictionScore = frictionScores.length > 0 
    ? (frictionScores.reduce((acc, s) => acc + s, 0) / frictionScores.length).toFixed(1)
    : "N/A";
  
  // Caller Types Data
  const callerTypesMap = data.calls.reduce((acc, call) => {
    const type = call.derived_metadata.caller_profile.caller_type;
    acc[type] = (acc[type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  const callerTypesData = Object.entries(callerTypesMap).map(([name, value]) => ({ name, value }));

  // Department Data
  const deptMap = data.calls.reduce((acc, call) => {
    const dept = call.derived_metadata.intent_classification.department_inferred;
    acc[dept] = (acc[dept] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  const deptData = Object.entries(deptMap).map(([name, value]) => ({ name, value }));

  // Resolution Status Data
  const statusMap = data.calls.reduce((acc, call) => {
    const status = call.pbx.cdr.disposition;
    acc[status] = (acc[status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  const statusData = Object.entries(statusMap).map(([name, value]) => ({ name, value }));

  // Sentiment Distribution Data
  const sentimentMap = data.calls.reduce((acc, call) => {
    const sentiment = call.derived_metadata.sentiment_analysis.caller_sentiment;
    acc[sentiment] = (acc[sentiment] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  const sentimentData = Object.entries(sentimentMap).map(([name, value]) => ({ name, value }));

  const SENTIMENT_COLORS: Record<string, string> = {
    positive: "#10b981",
    neutral: "#64748b",
    frustrated: "#f59e0b",
    angry: "#ef4444",
    anxious: "#8b5cf6",
    mixed: "#3b82f6",
  };

  // Filters
  const uniqueTypes = Array.from(new Set(data.calls.map(c => c.derived_metadata.caller_profile.caller_type)));
  const uniqueDepts = Array.from(new Set(data.calls.map(c => c.derived_metadata.intent_classification.department_inferred)));
  const uniqueStatuses = Array.from(new Set(data.calls.map(c => c.pbx.cdr.disposition)));
  const uniqueIntents = Array.from(new Set(data.calls.map(c => c.derived_metadata.intent_classification.primary_intent)));
  const uniqueSentiments = Array.from(new Set(data.calls.map(c => c.derived_metadata.sentiment_analysis.caller_sentiment)));

  const typeCounts = data.calls.reduce((acc, c) => { acc[c.derived_metadata.caller_profile.caller_type] = (acc[c.derived_metadata.caller_profile.caller_type] || 0) + 1; return acc; }, {} as Record<string, number>);
  const deptCounts = data.calls.reduce((acc, c) => { acc[c.derived_metadata.intent_classification.department_inferred] = (acc[c.derived_metadata.intent_classification.department_inferred] || 0) + 1; return acc; }, {} as Record<string, number>);
  const statusCounts = data.calls.reduce((acc, c) => { acc[c.pbx.cdr.disposition] = (acc[c.pbx.cdr.disposition] || 0) + 1; return acc; }, {} as Record<string, number>);
  const intentCounts = data.calls.reduce((acc, c) => { acc[c.derived_metadata.intent_classification.primary_intent] = (acc[c.derived_metadata.intent_classification.primary_intent] || 0) + 1; return acc; }, {} as Record<string, number>);
  const sentimentCounts = data.calls.reduce((acc, c) => { acc[c.derived_metadata.sentiment_analysis.caller_sentiment] = (acc[c.derived_metadata.sentiment_analysis.caller_sentiment] || 0) + 1; return acc; }, {} as Record<string, number>);

  const filteredCalls = data.calls.filter(call => {
    const matchesSearch = call.pbx.cdr.caller_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          call.call_id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          call.derived_metadata.intent_classification.primary_intent.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedTypes.size === 0 || selectedTypes.has(call.derived_metadata.caller_profile.caller_type);
    const matchesDept = selectedDepts.size === 0 || selectedDepts.has(call.derived_metadata.intent_classification.department_inferred);
    const matchesStatus = selectedStatuses.size === 0 || selectedStatuses.has(call.pbx.cdr.disposition);
    const matchesIntent = selectedIntents.size === 0 || selectedIntents.has(call.derived_metadata.intent_classification.primary_intent);
    const matchesSentiment = selectedSentiments.size === 0 || selectedSentiments.has(call.derived_metadata.sentiment_analysis.caller_sentiment);
    
    let matchesDate = true;
    if (startDate || endDate) {
      const callDate = new Date(call.pbx.cdr.call_start);
      if (startDate) {
        matchesDate = matchesDate && callDate >= new Date(startDate);
      }
      if (endDate) {
        // Set end date to end of day
        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999);
        matchesDate = matchesDate && callDate <= end;
      }
    }
    
    return matchesSearch && matchesType && matchesDept && matchesStatus && matchesIntent && matchesSentiment && matchesDate;
  });

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-200">
      {/* Header */}
      <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-10 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-emerald-600 text-white rounded-lg flex items-center justify-center">
              <Activity className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">Hotel Call Insights Dashboard</h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setData(null)}
                className="px-3 py-1.5 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-all duration-200"
              >
                Change Data
              </button>
              
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 transition-all duration-200"
                aria-label="Toggle dark mode"
              >
                {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          <MetricCard 
            title="Total Calls" 
            value={totalCalls.toString()} 
            icon={<PhoneCall className="w-5 h-5 text-blue-500" />} 
            trend="+12% from last week"
          />
          <MetricCard 
            title="Avg Resolution Time" 
            value={`${Math.floor(avgResolutionTime / 60)}m ${avgResolutionTime % 60}s`} 
            icon={<Clock className="w-5 h-5 text-emerald-500" />} 
            trend="-15s from last week"
          />
          <MetricCard 
            title="Escalation Rate" 
            value={`${escalationRate}%`} 
            icon={<AlertTriangle className="w-5 h-5 text-amber-500" />} 
            trend="Stable"
          />
          <MetricCard 
            title="Avg Friction" 
            value={avgFrictionScore} 
            icon={<Zap className="w-5 h-5 text-orange-500" />} 
            trend="Low Effort"
          />
          <MetricCard 
            title="Unique Callers" 
            value={new Set(data.calls.map(c => c.pbx.cdr.caller_number)).size.toString()} 
            icon={<Users className="w-5 h-5 text-purple-500" />} 
            trend="Active"
          />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ChartCard title="Caller Types">
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={callerTypesData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {callerTypesData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [value, 'Calls']} />
                <Legend className="capitalize" formatter={(value) => value.replace('_', ' ')} />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Calls by Department">
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={deptData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" width={100} tick={{fontSize: 12}} tickFormatter={(val) => val.replace('_', ' ')} className="capitalize" />
                <Tooltip cursor={{fill: '#f1f5f9'}} />
                <Bar dataKey="value" fill="#10b981" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Resolution Status">
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={statusData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[(index + 2) % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [value, 'Calls']} />
                <Legend className="capitalize" formatter={(value) => value.replace('_', ' ')} />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Caller Sentiment Distribution">
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={sentimentData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {sentimentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={SENTIMENT_COLORS[entry.name] || COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [value, 'Calls']} />
                <Legend className="capitalize" />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* Call List Section */}
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Faceted Sidebar */}
          <div className="w-full lg:w-64 flex-shrink-0 space-y-6">
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 p-5 transition-colors duration-200">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4 flex items-center">
                <Filter className="w-5 h-5 mr-2 text-slate-400 dark:text-slate-500" />
                Filters
              </h2>
              
              {/* Search */}
              <div className="mb-6">
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
                  <input 
                    type="text" 
                    placeholder="Search calls..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent w-full text-slate-900 dark:text-slate-100 transition-colors duration-200"
                  />
                </div>
              </div>

              {/* Date Filter */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-3 flex items-center">
                  <Calendar className="w-4 h-4 mr-2 text-slate-400 dark:text-slate-500" />
                  Date Range
                </h3>
                <div className="space-y-2">
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500 mb-1 ml-1">From</span>
                    <input 
                      type="date" 
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-colors duration-200"
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500 mb-1 ml-1">To</span>
                    <input 
                      type="date" 
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-colors duration-200"
                    />
                  </div>
                </div>
              </div>

              <FacetGroup title="Department" options={uniqueDepts} selected={selectedDepts} onChange={(val) => setSelectedDepts(toggleSet(selectedDepts, val))} counts={deptCounts} />
              <FacetGroup title="Caller Type" options={uniqueTypes} selected={selectedTypes} onChange={(val) => setSelectedTypes(toggleSet(selectedTypes, val))} counts={typeCounts} />
              <FacetGroup title="Primary Intent" options={uniqueIntents} selected={selectedIntents} onChange={(val) => setSelectedIntents(toggleSet(selectedIntents, val))} counts={intentCounts} />
              <FacetGroup title="Status" options={uniqueStatuses} selected={selectedStatuses} onChange={(val) => setSelectedStatuses(toggleSet(selectedStatuses, val))} counts={statusCounts} />
              <FacetGroup title="Sentiment" options={uniqueSentiments} selected={selectedSentiments} onChange={(val) => setSelectedSentiments(toggleSet(selectedSentiments, val))} counts={sentimentCounts} />
              
              {/* Clear Filters */}
              {(selectedTypes.size > 0 || selectedDepts.size > 0 || selectedStatuses.size > 0 || selectedIntents.size > 0 || selectedSentiments.size > 0 || searchQuery || startDate || endDate) && (
                <button 
                  onClick={() => {
                    setSelectedTypes(new Set());
                    setSelectedDepts(new Set());
                    setSelectedStatuses(new Set());
                    setSelectedIntents(new Set());
                    setSelectedSentiments(new Set());
                    setSearchQuery("");
                    setStartDate("");
                    setEndDate("");
                  }}
                  className="w-full py-2 mt-4 text-sm font-medium text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
                >
                  Clear All Filters
                </button>
              )}
            </div>
          </div>

          {/* Table */}
          <div className="flex-1 bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col transition-colors duration-200">
            <div className="px-6 py-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Call Records</h2>
              <span className="text-sm text-slate-500 dark:text-slate-400">{filteredCalls.length} results</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400">
                  <tr>
                    <th className="px-6 py-3 font-medium">Call ID</th>
                    <th className="px-6 py-3 font-medium">Caller</th>
                    <th className="px-6 py-3 font-medium">Type</th>
                    <th className="px-6 py-3 font-medium">Primary Intent</th>
                    <th className="px-6 py-3 font-medium">Status</th>
                    <th className="px-6 py-3 font-medium">Duration</th>
                    <th className="px-6 py-3 font-medium text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {filteredCalls.length > 0 ? (
                    filteredCalls.map((call) => (
                      <tr 
                        key={call.call_id} 
                        className="hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer transition-colors"
                        onClick={() => setSelectedCall(call)}
                      >
                        <td className="px-6 py-4 font-medium text-emerald-600 dark:text-emerald-500">{call.call_id}</td>
                        <td className="px-6 py-4">
                          <div className="font-medium text-slate-900 dark:text-slate-200">{call.pbx.cdr.caller_name}</div>
                          <div className="text-slate-500 dark:text-slate-400 text-xs">{call.pbx.cdr.caller_number}</div>
                        </td>
                        <td className="px-6 py-4 capitalize text-slate-600 dark:text-slate-300">{call.derived_metadata.caller_profile.caller_type.replace('_', ' ')}</td>
                        <td className="px-6 py-4 capitalize text-slate-600 dark:text-slate-300">{call.derived_metadata.intent_classification.primary_intent.replace(/_/g, ' ')}</td>
                        <td className="px-6 py-4">
                          <StatusBadge status={call.pbx.cdr.disposition} />
                        </td>
                        <td className="px-6 py-4 text-slate-500 dark:text-slate-400">
                          {Math.floor(call.pbx.cdr.total_duration_seconds / 60)}m {call.pbx.cdr.total_duration_seconds % 60}s
                        </td>
                        <td className="px-6 py-4 text-right">
                          <ChevronRight className="w-5 h-5 text-slate-400 dark:text-slate-500 inline-block" />
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={7} className="px-6 py-8 text-center text-slate-500 dark:text-slate-400">
                        No calls found matching your filters.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 mt-12 py-8 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-slate-900 dark:text-white font-semibold">Tom Griffin</div>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-slate-500 dark:text-slate-400">
              <a href="https://linkedin.com/in/tomgriffin" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">linkedin.com/in/tomgriffin</a>
              <span className="hidden md:inline text-slate-300 dark:text-slate-700">•</span>
              <a href="https://t.me/tomgriffin" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">t.me/tomgriffin</a>
              <span className="hidden md:inline text-slate-300 dark:text-slate-700">•</span>
              <a href="tel:2012598860" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">(201) 259-8860</a>
              <span className="hidden md:inline text-slate-300 dark:text-slate-700">•</span>
              <a href="mailto:tom@thegrif.net" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">tom@thegrif.net</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Call Details Modal */}
      <AnimatePresence>
        {selectedCall && (
          <CallDetailsModal call={selectedCall} onClose={() => setSelectedCall(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}

function FacetGroup({ title, options, selected, onChange, counts }: { title: string, options: string[], selected: Set<string>, onChange: (val: string) => void, counts: Record<string, number> }) {
  return (
    <div className="mb-6 last:mb-0">
      <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">{title}</h3>
      <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
        {options.map(opt => (
          <label key={opt} className="flex items-center justify-between group cursor-pointer">
            <div className="flex items-center">
              <input 
                type="checkbox" 
                checked={selected.has(opt)}
                onChange={() => onChange(opt)}
                className="w-4 h-4 rounded border-slate-300 dark:border-slate-600 text-emerald-600 focus:ring-emerald-500 dark:bg-slate-800"
              />
              <span className="ml-2 text-sm text-slate-600 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white capitalize transition-colors">
                {opt.replace(/_/g, ' ')}
              </span>
            </div>
            <span className="text-xs text-slate-400 dark:text-slate-500">{counts[opt] || 0}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

function MetricCard({ title, value, icon, trend }: { title: string, value: string, icon: React.ReactNode, trend: string }) {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-800 transition-colors duration-200">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</h3>
        <div className="p-2 bg-slate-50 dark:bg-slate-800 rounded-lg transition-colors duration-200">{icon}</div>
      </div>
      <div className="flex items-baseline space-x-2">
        <span className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">{value}</span>
      </div>
      <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">{trend}</p>
    </div>
  );
}

function ChartCard({ title, children }: { title: string, children: React.ReactNode }) {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-800 transition-colors duration-200">
      <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-6">{title}</h3>
      {children}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    ANSWERED: "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400",
    "NO ANSWER": "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400",
    BUSY: "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400",
    FAILED: "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400",
    CANCELLED: "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300",
  };
  
  return (
    <span className={`px-2.5 py-1 rounded-full text-xs font-medium capitalize ${styles[status] || "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"}`}>
      {status.replace('_', ' ')}
    </span>
  );
}

function CallDetailsModal({ call, onClose }: { call: CallData, onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        exit={{ opacity: 0 }} 
        className="absolute inset-0 bg-slate-900/40 dark:bg-slate-950/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <motion.div 
        initial={{ opacity: 0, y: 20, scale: 0.95 }} 
        animate={{ opacity: 1, y: 0, scale: 1 }} 
        exit={{ opacity: 0, y: 20, scale: 0.95 }} 
        className="relative w-full max-w-4xl max-h-[90vh] bg-white dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden flex flex-col border border-slate-200 dark:border-slate-800 transition-colors duration-200"
      >
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/50 transition-colors duration-200">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Call Report: {call.call_id}</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              {new Date(call.pbx.cdr.call_start).toLocaleString()} • {Math.floor(call.pbx.cdr.total_duration_seconds / 60)}m {call.pbx.cdr.total_duration_seconds % 60}s
            </p>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-full transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-8">
          
          {/* Executive Summary */}
          <section>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-3">Executive Summary</h3>
            <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/30 rounded-xl p-4 text-emerald-900 dark:text-emerald-100 transition-colors duration-200">
              <p className="leading-relaxed">{call.insights_report.executive_summary}</p>
            </div>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left Column */}
            <div className="space-y-8">
              <section>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-3">Call Details</h3>
                <dl className="grid grid-cols-2 gap-x-4 gap-y-4 text-sm">
                  <div>
                    <dt className="text-slate-500 dark:text-slate-400">Caller Name</dt>
                    <dd className="font-medium text-slate-900 dark:text-slate-200">{call.pbx.cdr.caller_name}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500 dark:text-slate-400">Caller Type</dt>
                    <dd className="font-medium text-slate-900 dark:text-slate-200 capitalize">{call.derived_metadata.caller_profile.caller_type.replace('_', ' ')}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500 dark:text-slate-400">Primary Intent</dt>
                    <dd className="font-medium text-slate-900 dark:text-slate-200 capitalize">{call.derived_metadata.intent_classification.primary_intent.replace(/_/g, ' ')}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500 dark:text-slate-400">Department</dt>
                    <dd className="font-medium text-slate-900 dark:text-slate-200 capitalize">{call.derived_metadata.intent_classification.department_inferred.replace('_', ' ')}</dd>
                  </div>
                </dl>
              </section>

              <section>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-3">Resolution & Sentiment</h3>
                <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 border border-slate-200 dark:border-slate-800 space-y-4 transition-colors duration-200">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600 dark:text-slate-400 text-sm">Status</span>
                    <StatusBadge status={call.pbx.cdr.disposition} />
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600 dark:text-slate-400 text-sm">Resolution Time</span>
                    <span className="font-medium text-slate-900 dark:text-slate-200">{call.pbx.cdr.total_duration_seconds}s</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600 dark:text-slate-400 text-sm">Caller Sentiment</span>
                    <span className="font-medium text-slate-900 dark:text-slate-200 capitalize">{call.derived_metadata.sentiment_analysis.caller_sentiment}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600 dark:text-slate-400 text-sm">Agent Courtesy</span>
                    <span className="font-medium text-slate-900 dark:text-slate-200">{call.insights_report.agent_performance?.courtesy_score || 'N/A'} / 5.0</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600 dark:text-slate-400 text-sm">Friction Score</span>
                    <span className="font-medium text-slate-900 dark:text-slate-200">{call.insights_report.dashboard_metrics?.friction_score || 'N/A'}</span>
                  </div>
                </div>
              </section>
            </div>

            {/* Right Column */}
            <div className="space-y-8">
              <section>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-3">Primary Issue</h3>
                <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-200 dark:border-slate-800 transition-colors duration-200">
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-200 capitalize mb-1">
                    {call.insights_report.primary_issue?.replace(/_/g, ' ') || 'N/A'}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Category: {call.insights_report.root_cause_category?.replace(/_/g, ' ')}</p>
                </div>
              </section>

              <section>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-3">Secondary Issues</h3>
                <ul className="space-y-2">
                  {call.insights_report.secondary_issues && call.insights_report.secondary_issues.length > 0 ? (
                    call.insights_report.secondary_issues.map((item, i) => (
                      <li key={i} className="flex items-center text-sm text-slate-700 dark:text-slate-300">
                        <div className="w-1.5 h-1.5 rounded-full bg-slate-400 mr-2" />
                        <span className="capitalize">{item.replace(/_/g, ' ')}</span>
                      </li>
                    ))
                  ) : (
                    <li className="text-sm text-slate-500 dark:text-slate-400 italic">None identified</li>
                  )}
                </ul>
              </section>

              <section>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-3">Intents & Keywords</h3>
                <div className="flex flex-wrap gap-2">
                  <span className="px-2.5 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-md text-xs font-semibold capitalize border border-emerald-200 dark:border-emerald-800/50">
                    {call.derived_metadata.intent_classification.primary_intent.replace(/_/g, ' ')}
                  </span>
                  {call.derived_metadata.intent_classification.secondary_intents?.map((kw, i) => (
                    <span key={i} className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-md text-xs font-medium capitalize border border-slate-200 dark:border-slate-700">
                      {kw.replace(/_/g, ' ')}
                    </span>
                  ))}
                </div>
              </section>
            </div>
          </div>

          {/* Transcript */}
          <section className="pt-4 border-t border-slate-200 dark:border-slate-800">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4">Transcript</h3>
            <div className="space-y-4 bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-200 dark:border-slate-800 max-h-64 overflow-y-auto transition-colors duration-200">
              {call.transcript.segments.map((segment, i) => (
                <div key={i} className={`flex flex-col ${segment.speaker === 'agent' || segment.speaker === 'agent_2' || segment.speaker === 'manager' ? 'items-start' : 'items-end'}`}>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">{segment.speaker_name} ({segment.speaker})</span>
                  <div className={`px-4 py-2 rounded-2xl max-w-[80%] text-sm ${
                    segment.speaker === 'agent' || segment.speaker === 'agent_2' || segment.speaker === 'manager'
                      ? 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 rounded-tl-none transition-colors duration-200' 
                      : 'bg-emerald-600 text-white rounded-tr-none'
                  }`}>
                    {segment.text}
                  </div>
                </div>
              ))}
            </div>
          </section>

        </div>
      </motion.div>
    </div>
  );
}
