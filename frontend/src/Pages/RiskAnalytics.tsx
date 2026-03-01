import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis
} from 'recharts';
import { ShieldAlert, TrendingDown, Activity, AlertCircle, Info } from 'lucide-react';
import { motion } from 'framer-motion';
import './RiskAnalytics.css';

const mockRiskData = {
    overallRisk: 'Moderate', // 'Low', 'Moderate', 'Critical'
    stressScore: 68,
    metrics: [
        { subject: 'Liquidity', A: 80, fullMark: 100 },
        { subject: 'Market Exposure', A: 65, fullMark: 100 },
        { subject: 'Debt Burden', A: 45, fullMark: 100 },
        { subject: 'Income Stability', A: 90, fullMark: 100 },
        { subject: 'Inflation Risk', A: 55, fullMark: 100 },
    ],
    cashflowProjection: [
        { month: 'Month 1', base: 4000, stress: 3500 },
        { month: 'Month 2', base: 4100, stress: 3200 },
        { month: 'Month 3', base: 4200, stress: 2800 },
        { month: 'Month 4', base: 4100, stress: 2500 },
        { month: 'Month 5', base: 4300, stress: 2100 },
        { month: 'Month 6', base: 4400, stress: 1800 },
    ],
    scenarios: [
        { id: 1, title: 'Job Loss (6 Months)', impact: 'High', description: 'Simulates complete loss of primary income for 6 months.', survival: '3.5 months' },
        { id: 2, title: 'Market Crash (-30%)', impact: 'Moderate', description: 'Simulates a 30% drop in stock portfolio value.', survival: 'No immediate liquidity impact' },
        { id: 3, title: 'Medical Emergency', impact: 'Critical', description: 'Simulates a sudden $15,000 out-of-pocket expense.', survival: 'Requires debt' }
    ],
    mitigations: [
        { title: 'Increase Emergency Fund', detail: 'You are 2.5 months short of the recommended 6-month runway. Reallocate $300/mo to savings.' },
        { title: 'Diversify Market Exposure', detail: 'Tech stocks make up 60% of your portfolio. Consider index funds to reduce volatility risk.' },
        { title: 'Accelerate High-Interest Debt', detail: 'Credit card utilization is adding 15% stress to your monthly obligations. Focus on Avalanche.' }
    ]
};

const containerVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.1 }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const RiskAnalytics = () => {
    return (
        <motion.div
            className="risk-analytics-page"
            variants={containerVariants}
            initial="hidden"
            animate="show"
        >
            <div className="flex justify-between align-center mb-8">
                <div>
                    <h1 className="text-2xl font-bold">Risk & Vulnerability Analytics</h1>
                    <p className="text-secondary">AI-driven financial stress testing and scenario modeling.</p>
                </div>
                <div className={`risk-level-badge ${mockRiskData.overallRisk.toLowerCase()}`}>
                    <ShieldAlert size={20} />
                    <span>Risk Level: {mockRiskData.overallRisk}</span>
                </div>
            </div>

            <div className="grid-cols-layout mb-6">
                <motion.div variants={itemVariants} className="risk-card">
                    <h3 className="card-title-sm mb-4">Vulnerability Matrix</h3>
                    <div style={{ width: '100%', height: 300 }}>
                        <ResponsiveContainer>
                            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={mockRiskData.metrics}>
                                <PolarGrid stroke="var(--border-color)" />
                                <PolarAngleAxis dataKey="subject" tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} />
                                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                                <Radar name="Risk Exposure" dataKey="A" stroke="var(--warning-color)" fill="var(--warning-bg)" fillOpacity={0.6} />
                                <Tooltip contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', borderRadius: '8px' }} />
                            </RadarChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                <motion.div variants={itemVariants} className="risk-card">
                    <h3 className="card-title-sm mb-4">6-Month Stress Test Projection</h3>
                    <p className="text-sm text-secondary mb-4 flex align-center gap-2">
                        <Info size={16} /> Base Cashflow vs Extreme Stress Scenario (Job Loss + Market Dip)
                    </p>
                    <div style={{ width: '100%', height: 260 }}>
                        <ResponsiveContainer>
                            <AreaChart data={mockRiskData.cashflowProjection} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorBase" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="var(--primary-color)" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="var(--primary-color)" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorStress" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="var(--loss-color)" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="var(--loss-color)" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <XAxis dataKey="month" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val}`} />
                                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', borderRadius: '8px' }}
                                    itemStyle={{ color: 'var(--text-primary)' }}
                                />
                                <Area type="monotone" dataKey="base" name="Base Expected" stroke="var(--primary-color)" fillOpacity={1} fill="url(#colorBase)" />
                                <Area type="monotone" dataKey="stress" name="Severe Stress" stroke="var(--loss-color)" fillOpacity={1} fill="url(#colorStress)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>
            </div>

            <div className="grid-cols-layout gap-6">
                <motion.div variants={itemVariants} className="risk-card">
                    <h3 className="card-title-sm mb-4 flex align-center gap-2"><Activity size={18} /> Simulated Scenarios</h3>
                    <div className="scenario-grid">
                        {mockRiskData.scenarios.map((scenario) => (
                            <div key={scenario.id} className="scenario-box">
                                <div className="flex justify-between align-center mb-2">
                                    <h5 className="font-600">{scenario.title}</h5>
                                    <span className={`text-xs font-bold ${scenario.impact === 'Critical' ? 'text-loss' : scenario.impact === 'Moderate' ? 'text-warning' : 'text-primary'}`}>
                                        {scenario.impact}
                                    </span>
                                </div>
                                <p className="text-secondary text-sm mb-3">{scenario.description}</p>
                                <div className="text-sm font-500">
                                    <span className="text-muted">Survival Outcome: </span>
                                    <span>{scenario.survival}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>

                <motion.div variants={itemVariants} className="risk-card mitigation-panel">
                    <h3 className="card-title-sm mb-4 flex align-center gap-2"><TrendingDown size={18} /> AI Mitigation Strategy</h3>
                    <div className="flex flex-col">
                        {mockRiskData.mitigations.map((item, index) => (
                            <div key={index} className="mitigation-item">
                                <div className="mitigation-icon">
                                    <AlertCircle size={16} />
                                </div>
                                <div>
                                    <h5 className="font-600 text-sm mb-1">{item.title}</h5>
                                    <p className="text-sm text-secondary">{item.detail}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

        </motion.div>
    );
};

export default RiskAnalytics;
