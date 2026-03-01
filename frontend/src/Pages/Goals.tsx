import { motion } from 'framer-motion';
import { Target, TrendingUp, Calendar, Play, Edit2 } from 'lucide-react';
import './Goals.css';

const mockGoals = [
    {
        id: 1,
        title: 'House Downpayment',
        targetAmount: 50000,
        currentSaved: 12000,
        deadlineMonths: 24,
        monthlyRequired: 1583,
        autoSave: true,
        progress: 24, // percentage
        status: 'On Track'
    },
    {
        id: 2,
        title: 'Emergency Fund',
        targetAmount: 15000,
        currentSaved: 10500,
        deadlineMonths: 6,
        monthlyRequired: 750,
        autoSave: false,
        progress: 70,
        status: 'Ahead'
    },
    {
        id: 3,
        title: 'Italy Vacation',
        targetAmount: 8500,
        currentSaved: 2000,
        deadlineMonths: 12,
        monthlyRequired: 541,
        autoSave: true,
        progress: 23,
        status: 'Behind'
    }
];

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

const Goals = () => {
    const totalTarget = mockGoals.reduce((acc, goal) => acc + goal.targetAmount, 0);
    const totalSaved = mockGoals.reduce((acc, goal) => acc + goal.currentSaved, 0);
    const avgProgress = (totalSaved / totalTarget) * 100;

    return (
        <motion.div
            className="goals-page"
            variants={containerVariants}
            initial="hidden"
            animate="show"
        >
            <div className="flex justify-between align-center mb-8">
                <div>
                    <h1 className="text-2xl font-bold">Goal Planning</h1>
                    <p className="text-secondary">Track, simulate, and achieve your financial milestones.</p>
                </div>
                <button className="btn-primary flex align-center gap-2">
                    <Target size={18} /> Create New Goal
                </button>
            </div>

            <div className="goals-header-stats">
                <div className="goal-stat">
                    <span className="text-sm text-secondary">Total Target</span>
                    <span className="text-2xl font-bold">${totalTarget.toLocaleString()}</span>
                </div>
                <div className="goal-stat">
                    <span className="text-sm text-secondary">Total Saved</span>
                    <span className="text-2xl font-bold text-profit">${totalSaved.toLocaleString()}</span>
                </div>
                <div className="goal-stat">
                    <span className="text-sm text-secondary">Overall Progress</span>
                    <span className="text-2xl font-bold text-primary">{avgProgress.toFixed(1)}%</span>
                </div>
            </div>

            <div className="grid-3">
                {mockGoals.map((goal) => (
                    <motion.div key={goal.id} variants={itemVariants} className="goal-card">
                        <div className="flex justify-between align-center">
                            <div className="goal-icon-wrapper">
                                <Target size={24} />
                            </div>
                            <span className={`status-badge text-xs ${goal.status === 'On Track' ? 'low' : goal.status === 'Ahead' ? 'low' : 'high'}`}>
                                {goal.status}
                            </span>
                        </div>

                        <h3 className="card-title-sm mb-1">{goal.title}</h3>
                        <p className="text-xs text-secondary mb-4 flex align-center gap-1">
                            <Calendar size={14} /> Target: {goal.deadlineMonths} months
                        </p>

                        <div className="flex justify-between text-sm mb-1">
                            <span className="font-500">${goal.currentSaved.toLocaleString()}</span>
                            <span className="text-muted">/ ${goal.targetAmount.toLocaleString()}</span>
                        </div>

                        <div className="goal-progress-container">
                            <div className="progress-bg">
                                <div className={`progress-fill ${goal.progress < 30 ? 'warning' : 'primary'}`} style={{ width: `${goal.progress}%` }}></div>
                            </div>
                            <div className="flex justify-between text-xs text-secondary mt-2">
                                <span>{goal.progress}% funded</span>
                                <span><TrendingUp size={12} className="inline mr-1" /> req: ${goal.monthlyRequired}/mo</span>
                            </div>
                        </div>

                        <div className="goal-actions">
                            <button className="btn-primary" style={{ flex: 1, padding: '0.5rem', fontSize: '0.875rem' }}>
                                Deposit
                            </button>
                            <button className="btn-icon" aria-label="Simulate">
                                <Play size={16} />
                            </button>
                            <button className="btn-icon" aria-label="Edit">
                                <Edit2 size={16} />
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>

        </motion.div>
    );
};

export default Goals;
