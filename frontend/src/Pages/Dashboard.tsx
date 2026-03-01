import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import {
    AlertTriangle, TrendingUp, Zap, Clock, ShieldAlert
} from 'lucide-react';
import { motion } from 'framer-motion';
import './Dashboard.css';

// Mock Data
const data = {
    score: 72,
    riskLevel: 'Moderate', // 'Low', 'Moderate', 'High'
    dti: 35, // Debt-to-Income
    liquidityMonths: 3.5,
    loanStrategy: {
        best: 'Avalanche',
        interestSaved: 4250.00,
        tenureSaved: 18, // months
    },
    risk: {
        stressProbability: 25,
        confidence: 88,
        alerts: [
            'Credit card utilization exceeds 30%',
            'Emergency fund is below recomended 6 months'
        ]
    },
    extraPaymentImpact: [
        { name: 'Student Loan', origTenure: 120, newTenure: 90, intSaved: 2500, extra: 150 },
        { name: 'Auto Loan', origTenure: 60, newTenure: 48, intSaved: 800, extra: 50 },
    ],
    goals: [
        { title: 'House Downpayment', progress: 20, target: 50000, current: 10000, reqMonthly: 1150, rec: 'Increase by $200/mo' }
    ],
    stocks: [
        { symbol: 'AAPL', shares: 50, buyPrice: 150, currentPrice: 185 },
        { symbol: 'TSLA', shares: 10, buyPrice: 200, currentPrice: 160 },
    ],
    stockSimulation: {
        futureValue: 35000, gains: 12000, years: 5, growthRate: 8.5
    },
    customInvestments: [
        { type: 'withdraw_now', amountReceived: 10500, futureValueIfHeld: 15000, missedGains: 4500 },
        { type: 'hold', futureValue: 20000, totalGains: 10000 }
    ],
    aiActionPlan: [
        { action: 'Pay an extra $150/mo towards Student Loan', scoreImpact: '+12', riskImpact: '-10%' },
        { action: 'Reallocate $100/mo from TSP to Emergency Savings', scoreImpact: '+5', riskImpact: '-15%' },
        { action: 'Hold TSLA and wait for market recovery', scoreImpact: '+0', riskImpact: '0%' }
    ]
};

const chartData = [
    { name: 'Snowball', interest: 12000, time: 60 },
    { name: 'Avalanche', interest: 7750, time: 42 },
    { name: 'Current', interest: 14000, time: 72 },
];

const containerVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

// Circular progress calculation
const scoreRadius = 90;
const scoreCircumference = 2 * Math.PI * scoreRadius;
const scoreStrokeDashoffset = scoreCircumference - (data.score / 100) * scoreCircumference;

const Dashboard = () => {
    return (
        <motion.div
            className="dashboard-page relative"
            variants={containerVariants}
            initial="hidden"
            animate="show"
        >
            <div className="flex justify-between align-center mb-8">
                <div>
                    <h1 className="text-2xl font-bold">Financial Intelligence Dashboard</h1>
                    <p className="text-secondary">AI-generated strategy and risk analysis based on your data.</p>
                </div>
                <button className="btn-primary">Download Report</button>
            </div>

            {/* Overview Grid */}
            <div className="grid-4 mb-6">
                {/* Score Card */}
                <motion.div variants={itemVariants} className="premium-card score-card flex-center col-span-1">
                    <h3 className="card-title-sm mb-4 text-center">Financial Score</h3>
                    <div className="relative flex-center mb-2">
                        <svg className="circular-chart primary" width="200" height="200">
                            <circle className="circle-bg" cx="100" cy="100" r={scoreRadius} />
                            <circle
                                className="circle"
                                cx="100" cy="100" r={scoreRadius}
                                strokeDasharray={scoreCircumference}
                                strokeDashoffset={scoreStrokeDashoffset}
                            />
                        </svg>
                        <div className="score-value-overlay">
                            <span className="text-4xl font-bold">{data.score}</span>
                            <span className="text-muted text-sm d-block">/ 100</span>
                        </div>
                    </div>
                    <p className="text-profit font-600">Great standing</p>
                </motion.div>

                <div className="grid-cols-layout col-span-3">
                    <div className="premium-card">
                        <h3 className="card-title-sm mb-4 flex align-center gap-2"><ShieldAlert size={18} /> Risk Level</h3>
                        <div className={`status-badge large ${data.riskLevel.toLowerCase()}`}>
                            {data.riskLevel}
                        </div>

                        <div className="mt-6">
                            <div className="flex justify-between mb-2">
                                <span className="text-sm font-500">Debt-to-Income (DTI)</span>
                                <span className="text-sm font-bold">{data.dti}%</span>
                            </div>
                            <div className="progress-bg">
                                <div className="progress-fill warning" style={{ width: `${data.dti}%` }}></div>
                            </div>
                        </div>

                        <div className="mt-6 flex align-center gap-4">
                            <div className="stat-box">
                                <h4 className="text-muted text-xs uppercase mb-1">Liquidity</h4>
                                <div className="text-xl font-bold">{data.liquidityMonths} <span className="text-sm font-normal text-secondary">months</span></div>
                            </div>
                            <div className="stat-box">
                                <h4 className="text-muted text-xs uppercase mb-1">AI Confidence</h4>
                                <div className="text-xl font-bold text-profit">{data.risk.confidence}%</div>
                            </div>
                        </div>
                    </div>

                    <div className="premium-card">
                        <div className="flex justify-between align-center mb-6">
                            <h3 className="card-title-sm flex align-center gap-2"><Zap size={20} className="text-secondary" /> AI Action Plan</h3>
                            <span className="text-xs text-muted uppercase tracking-wider font-600">Priority: High</span>
                        </div>
                        <ul className="action-list">
                            {data.aiActionPlan.map((plan, i) => (
                                <motion.li
                                    key={i}
                                    className="action-item"
                                    whileHover={{ x: 6 }}
                                    transition={{ type: "spring", stiffness: 300 }}
                                >
                                    <div className="action-bullet">
                                        {i === 0 ? <TrendingUp size={16} /> : i === 1 ? <ShieldAlert size={16} /> : <Clock size={16} />}
                                    </div>
                                    <div className="action-text">
                                        <p className="font-600 text-sm">{plan.action}</p>
                                        <div className="flex gap-4 mt-2">
                                            <span className="text-xs font-bold text-profit bg-profit-bg px-2 py-1 rounded">Score {plan.scoreImpact}</span>
                                            <span className="text-xs font-bold text-warning bg-warning-bg px-2 py-1 rounded">Risk {plan.riskImpact}</span>
                                        </div>
                                    </div>
                                </motion.li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            {/* Loan Strategy & Extra Payment */}
            <div className="grid-2 mb-6">
                <div className="premium-card">
                    <h3 className="card-title mb-4 flex justify-between">
                        <span>Loan Strategy Comparison</span>
                        <span className="bg-primary-light badge-sm">Optimum: {data.loanStrategy.best}</span>
                    </h3>
                    <div className="flex gap-6 mb-6">
                        <div className="highlight-box profit">
                            <span className="text-sm text-secondary block mb-1">Interest Saved</span>
                            <span className="text-2xl font-bold text-profit">${data.loanStrategy.interestSaved.toLocaleString()}</span>
                        </div>
                        <div className="highlight-box primary">
                            <span className="text-sm text-secondary block mb-1">Time Saved</span>
                            <span className="text-2xl font-bold text-primary">{data.loanStrategy.tenureSaved} months</span>
                        </div>
                    </div>

                    <div className="chart-container">
                        <ResponsiveContainer width="100%" height={250}>
                            <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-secondary)' }} />
                                <YAxis yAxisId="left" orientation="left" stroke="var(--primary-color)" axisLine={false} tickLine={false} />
                                <YAxis yAxisId="right" orientation="right" stroke="var(--warning-color)" axisLine={false} tickLine={false} />
                                <Tooltip cursor={{ fill: 'rgba(0,0,0,0.05)' }} contentStyle={{ backgroundColor: 'var(--bg-card)', borderRadius: '8px', border: '1px solid var(--border-color)' }} />
                                <Legend />
                                <Bar yAxisId="left" dataKey="interest" name="Total Interest ($)" fill="var(--primary-color)" radius={[4, 4, 0, 0]} />
                                <Bar yAxisId="right" dataKey="time" name="Time (Months)" fill="var(--warning-color)" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="premium-card flex flex-col">
                    <h3 className="card-title mb-4">Extra Payment Impact</h3>
                    <div className="flex-1 overflow-auto">
                        <table className="premium-table">
                            <thead>
                                <tr>
                                    <th>Loan</th>
                                    <th>Extra/Mo</th>
                                    <th>New Tenure</th>
                                    <th>Interest Saved</th>
                                </tr>
                            </thead>
                            <tbody>
                                {data.extraPaymentImpact.map((item, i) => (
                                    <tr key={i}>
                                        <td className="font-500">{item.name}</td>
                                        <td>${item.extra}</td>
                                        <td>{item.newTenure} mo <span className="text-xs text-profit">(-{item.origTenure - item.newTenure})</span></td>
                                        <td className="text-profit font-600">${item.intSaved.toLocaleString()}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="mt-6 pt-4 border-t border-color">
                        <h4 className="text-sm font-600 mb-3 flex align-center gap-2 text-warning"><AlertTriangle size={16} /> Risk Alerts</h4>
                        {data.risk.alerts.map((alert, i) => (
                            <div key={i} className="alert-card warning mb-2">
                                {alert}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Stocks & Goals */}
            <h2 className="text-xl font-bold mt-8 mb-4">Wealth Building</h2>
            <div className="grid-2 mb-6">
                <div className="premium-card">
                    <h3 className="card-title mb-4">Stock Portfolio Analysis</h3>
                    <div className="overflow-auto mb-6">
                        <table className="premium-table">
                            <thead>
                                <tr>
                                    <th>Symbol</th>
                                    <th>Shares</th>
                                    <th>Price</th>
                                    <th>Current</th>
                                    <th>Return</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {data.stocks.map((stock, i) => {
                                    const currentValue = stock.shares * stock.currentPrice;
                                    const investment = stock.shares * stock.buyPrice;
                                    const profit = currentValue - investment;
                                    const ret = (profit / investment) * 100;
                                    const isProfit = ret >= 0;

                                    return (
                                        <tr key={i}>
                                            <td className="font-600">{stock.symbol}</td>
                                            <td>{stock.shares}</td>
                                            <td>${stock.buyPrice}</td>
                                            <td>${stock.currentPrice}</td>
                                            <td className={isProfit ? 'text-profit font-600' : 'text-loss font-600'}>
                                                {isProfit ? '+' : ''}{ret.toFixed(2)}%
                                            </td>
                                            <td>
                                                <span className={`badge-sm ${isProfit ? 'bg-warning-light' : 'bg-primary-light'}`}>
                                                    {isProfit ? 'Hold' : 'Buy More'}
                                                </span>
                                            </td>
                                        </tr>
                                    )
                                })}
                            </tbody>
                        </table>
                    </div>

                    <div className="simulation-card">
                        <h4 className="text-sm font-600 mb-3 flex align-center gap-2"><TrendingUp size={16} /> 5-Year AI Simulation</h4>
                        <div className="grid-3">
                            <div>
                                <span className="text-xs text-secondary d-block">Expected Value</span>
                                <span className="font-bold text-lg">${data.stockSimulation.futureValue.toLocaleString()}</span>
                            </div>
                            <div>
                                <span className="text-xs text-secondary d-block">Projected Gains</span>
                                <span className="font-bold text-lg text-profit">+${data.stockSimulation.gains.toLocaleString()}</span>
                            </div>
                            <div>
                                <span className="text-xs text-secondary d-block">Avg Growth/Yr</span>
                                <span className="font-bold text-lg text-primary">{data.stockSimulation.growthRate}%</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="premium-card flex flex-col">
                    <h3 className="card-title mb-4">Goals Planner & Custom Investments</h3>

                    <div className="mb-6">
                        {data.goals.map((g, i) => (
                            <div key={i} className="mb-4">
                                <div className="flex justify-between mb-2">
                                    <span className="font-500">{g.title}</span>
                                    <span className="font-600">${g.current.toLocaleString()} / ${g.target.toLocaleString()}</span>
                                </div>
                                <div className="progress-bg mb-2">
                                    <div className="progress-fill primary" style={{ width: `${g.progress}%` }}></div>
                                </div>
                                <div className="flex justify-between align-center px-1">
                                    <span className="text-xs text-secondary">Req: ${g.reqMonthly}/mo</span>
                                    <span className="text-xs font-500 text-primary bg-primary-light px-2 py-1 rounded-sm">AI: {g.rec}</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-auto border-t border-color pt-4">
                        <h4 className="text-sm font-600 mb-3 flex align-center gap-2"><Clock size={16} /> Custom Invst. Simulator (Withdraw Now vs Hold)</h4>

                        <div className="grid-2">
                            <div className="stat-box loss-border">
                                <h5 className="font-600 text-sm mb-1">If Withdraw Now</h5>
                                <span className="text-lg font-bold">${data.customInvestments[0]?.amountReceived?.toLocaleString() ?? 0}</span>
                                <p className="text-xs text-loss mt-1">Missed Gains: ${data.customInvestments[0]?.missedGains?.toLocaleString() ?? 0}</p>
                            </div>
                            <div className="stat-box profit-border">
                                <h5 className="font-600 text-sm mb-1">If Held to Term</h5>
                                <span className="text-lg font-bold">${data.customInvestments[1]?.futureValue?.toLocaleString() ?? 0}</span>
                                <p className="text-xs text-profit mt-1">Total Gains: ${data.customInvestments[1]?.totalGains?.toLocaleString() ?? 0}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default Dashboard;
