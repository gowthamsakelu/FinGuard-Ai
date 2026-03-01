import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Trash2, ChevronRight, Activity } from 'lucide-react';
import './InputForm.css';

const InputForm = () => {
    const navigate = useNavigate();
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Form State
    const [basics, setBasics] = useState({ income: '', expenses: '', emergencySavings: '' });

    const [loans, setLoans] = useState([
        { id: 1, name: 'Student Loan', principal: '30000', rate: '5', tenure: '10', extra: '100' }
    ]);

    const [goals, setGoals] = useState([
        { id: 1, name: 'House Downpayment', amount: '50000', months: '36', current: '10000' }
    ]);

    const [stocks, setStocks] = useState([
        { id: 1, symbol: 'AAPL', shares: '50', price: '150' }
    ]);

    const [investments, setInvestments] = useState([
        { id: 1, principal: '5000', rate: '7', tenure: '5', compounding: 'yearly', withdrawNow: false }
    ]);

    // Handlers
    const handleBasicsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setBasics({ ...basics, [e.target.name]: e.target.value });
    };

    const addLoan = () => setLoans([...loans, { id: Date.now(), name: '', principal: '', rate: '', tenure: '', extra: '' }]);
    const removeLoan = (id: number) => setLoans(loans.filter(l => l.id !== id));
    const updateLoan = (id: number, field: string, value: string) => {
        setLoans(loans.map(l => l.id === id ? { ...l, [field]: value } : l));
    };

    const addGoal = () => setGoals([...goals, { id: Date.now(), name: '', amount: '', months: '', current: '' }]);
    const removeGoal = (id: number) => setGoals(goals.filter(g => g.id !== id));
    const updateGoal = (id: number, field: string, value: string) => {
        setGoals(goals.map(g => g.id === id ? { ...g, [field]: value } : g));
    };

    const addStock = () => setStocks([...stocks, { id: Date.now(), symbol: '', shares: '', price: '' }]);
    const removeStock = (id: number) => setStocks(stocks.filter(s => s.id !== id));
    const updateStock = (id: number, field: string, value: string) => {
        setStocks(stocks.map(s => s.id === id ? { ...s, [field]: value } : s));
    };

    const addInvestment = () => setInvestments([...investments, { id: Date.now(), principal: '', rate: '', tenure: '', compounding: 'yearly', withdrawNow: false }]);
    const removeInvestment = (id: number) => setInvestments(investments.filter(i => i.id !== id));
    const updateInvestment = (id: number, field: string, value: any) => {
        setInvestments(investments.map(i => i.id === id ? { ...i, [field]: value } : i));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate API Call
        setTimeout(() => {
            setIsSubmitting(false);
            navigate('/dashboard');
        }, 1500);
    };

    return (
        <div className="input-form-page relative">
            <div className="form-header">
                <h1 className="text-2xl font-bold mb-2">Financial Profile Setup</h1>
                <p className="text-secondary">Provide your financial details to let our AI generate the optimal strategy.</p>
            </div>

            <form onSubmit={handleSubmit} className="form-container">

                {/* Sections */}
                <div className="premium-card form-section-card">
                    <div className="section-header">
                        <h3>Income & Expenses</h3>
                    </div>
                    <div className="grid-3">
                        <div>
                            <label className="premium-label">Monthly Income ($)</label>
                            <input type="number" name="income" value={basics.income} onChange={handleBasicsChange} className="premium-input" placeholder="e.g. 5000" />
                        </div>
                        <div>
                            <label className="premium-label">Monthly Expenses ($)</label>
                            <input type="number" name="expenses" value={basics.expenses} onChange={handleBasicsChange} className="premium-input" placeholder="e.g. 3000" />
                        </div>
                        <div>
                            <label className="premium-label">Emergency Savings ($)</label>
                            <input type="number" name="emergencySavings" value={basics.emergencySavings} onChange={handleBasicsChange} className="premium-input" placeholder="e.g. 10000" />
                        </div>
                    </div>
                </div>

                {/* Loans */}
                <div className="premium-card form-section-card">
                    <div className="section-header flex justify-between align-center">
                        <h3>Loans & Debt</h3>
                        <button type="button" onClick={addLoan} className="btn-secondary btn-small">
                            <Plus size={16} /> Add Loan
                        </button>
                    </div>
                    {loans.map((loan, i) => (
                        <div key={loan.id} className="dynamic-row">
                            <div className="row-number">{i + 1}</div>
                            <div className="row-content grid-5">
                                <div>
                                    <label className="premium-label">Loan Name</label>
                                    <input type="text" value={loan.name} onChange={(e) => updateLoan(loan.id, 'name', e.target.value)} className="premium-input" placeholder="Auto Loan" />
                                </div>
                                <div>
                                    <label className="premium-label">Principal ($)</label>
                                    <input type="number" value={loan.principal} onChange={(e) => updateLoan(loan.id, 'principal', e.target.value)} className="premium-input" placeholder="15000" />
                                </div>
                                <div>
                                    <label className="premium-label">Interest (%)</label>
                                    <input type="number" step="0.1" value={loan.rate} onChange={(e) => updateLoan(loan.id, 'rate', e.target.value)} className="premium-input" placeholder="6.5" />
                                </div>
                                <div>
                                    <label className="premium-label">Tenure (Yrs)</label>
                                    <input type="number" value={loan.tenure} onChange={(e) => updateLoan(loan.id, 'tenure', e.target.value)} className="premium-input" placeholder="5" />
                                </div>
                                <div>
                                    <label className="premium-label">Extra/Mo ($)</label>
                                    <input type="number" value={loan.extra} onChange={(e) => updateLoan(loan.id, 'extra', e.target.value)} className="premium-input" placeholder="0" />
                                </div>
                            </div>
                            <button type="button" onClick={() => removeLoan(loan.id)} className="icon-btn delete-btn">
                                <Trash2 size={18} />
                            </button>
                        </div>
                    ))}
                    {loans.length === 0 && <p className="empty-state">No loans added.</p>}
                </div>

                {/* Goals */}
                <div className="premium-card form-section-card">
                    <div className="section-header flex justify-between align-center">
                        <h3>Financial Goals</h3>
                        <button type="button" onClick={addGoal} className="btn-secondary btn-small">
                            <Plus size={16} /> Add Goal
                        </button>
                    </div>
                    {goals.map((goal, i) => (
                        <div key={goal.id} className="dynamic-row">
                            <div className="row-number">{i + 1}</div>
                            <div className="row-content grid-4">
                                <div>
                                    <label className="premium-label">Goal Name</label>
                                    <input type="text" value={goal.name} onChange={(e) => updateGoal(goal.id, 'name', e.target.value)} className="premium-input" placeholder="Vacation" />
                                </div>
                                <div>
                                    <label className="premium-label">Target ($)</label>
                                    <input type="number" value={goal.amount} onChange={(e) => updateGoal(goal.id, 'amount', e.target.value)} className="premium-input" placeholder="5000" />
                                </div>
                                <div>
                                    <label className="premium-label">Time (Months)</label>
                                    <input type="number" value={goal.months} onChange={(e) => updateGoal(goal.id, 'months', e.target.value)} className="premium-input" placeholder="12" />
                                </div>
                                <div>
                                    <label className="premium-label">Saved ($)</label>
                                    <input type="number" value={goal.current} onChange={(e) => updateGoal(goal.id, 'current', e.target.value)} className="premium-input" placeholder="1000" />
                                </div>
                            </div>
                            <button type="button" onClick={() => removeGoal(goal.id)} className="icon-btn delete-btn">
                                <Trash2 size={18} />
                            </button>
                        </div>
                    ))}
                    {goals.length === 0 && <p className="empty-state">No goals added.</p>}
                </div>

                {/* Stocks */}
                <div className="premium-card form-section-card">
                    <div className="section-header flex justify-between align-center">
                        <h3>Stock Portfolio</h3>
                        <button type="button" onClick={addStock} className="btn-secondary btn-small">
                            <Plus size={16} /> Add Stock
                        </button>
                    </div>
                    {stocks.map((stock, i) => (
                        <div key={stock.id} className="dynamic-row">
                            <div className="row-number">{i + 1}</div>
                            <div className="row-content grid-3">
                                <div>
                                    <label className="premium-label">Symbol</label>
                                    <input type="text" value={stock.symbol} onChange={(e) => updateStock(stock.id, 'symbol', e.target.value)} className="premium-input uppercase" placeholder="TSLA" />
                                </div>
                                <div>
                                    <label className="premium-label">Shares</label>
                                    <input type="number" value={stock.shares} onChange={(e) => updateStock(stock.id, 'shares', e.target.value)} className="premium-input" placeholder="10" />
                                </div>
                                <div>
                                    <label className="premium-label">Avg Purchase Price ($)</label>
                                    <input type="number" value={stock.price} onChange={(e) => updateStock(stock.id, 'price', e.target.value)} className="premium-input" placeholder="200" />
                                </div>
                            </div>
                            <button type="button" onClick={() => removeStock(stock.id)} className="icon-btn delete-btn">
                                <Trash2 size={18} />
                            </button>
                        </div>
                    ))}
                    {stocks.length === 0 && <p className="empty-state">No stocks added.</p>}
                </div>

                {/* Custom Investments */}
                <div className="premium-card form-section-card">
                    <div className="section-header flex justify-between align-center">
                        <h3>Custom Investments</h3>
                        <button type="button" onClick={addInvestment} className="btn-secondary btn-small">
                            <Plus size={16} /> Add Investment
                        </button>
                    </div>
                    {investments.map((inv, i) => (
                        <div key={inv.id} className="dynamic-row">
                            <div className="row-number">{i + 1}</div>
                            <div className="row-content grid-5 align-end">
                                <div>
                                    <label className="premium-label">Principal ($)</label>
                                    <input type="number" value={inv.principal} onChange={(e) => updateInvestment(inv.id, 'principal', e.target.value)} className="premium-input" placeholder="10000" />
                                </div>
                                <div>
                                    <label className="premium-label">Rate (%)</label>
                                    <input type="number" step="0.1" value={inv.rate} onChange={(e) => updateInvestment(inv.id, 'rate', e.target.value)} className="premium-input" placeholder="5.5" />
                                </div>
                                <div>
                                    <label className="premium-label">Tenure (Yrs)</label>
                                    <input type="number" value={inv.tenure} onChange={(e) => updateInvestment(inv.id, 'tenure', e.target.value)} className="premium-input" placeholder="10" />
                                </div>
                                <div>
                                    <label className="premium-label">Compound</label>
                                    <select value={inv.compounding} onChange={(e) => updateInvestment(inv.id, 'compounding', e.target.value)} className="premium-input">
                                        <option value="yearly">Yearly</option>
                                        <option value="monthly">Monthly</option>
                                        <option value="quarterly">Quarterly</option>
                                    </select>
                                </div>
                                <div className="toggle-container">
                                    <label className="toggle-label">
                                        <input type="checkbox" checked={inv.withdrawNow} onChange={(e) => updateInvestment(inv.id, 'withdrawNow', e.target.checked)} />
                                        <span className="toggle-text">Withdraw Now?</span>
                                    </label>
                                </div>
                            </div>
                            <button type="button" onClick={() => removeInvestment(inv.id)} className="icon-btn delete-btn" style={{ marginBottom: '1rem' }}>
                                <Trash2 size={18} />
                            </button>
                        </div>
                    ))}
                    {investments.length === 0 && <p className="empty-state">No investments added.</p>}
                </div>

                <div className="form-actions">
                    <button type="submit" className="btn-primary analyze-btn" disabled={isSubmitting}>
                        {isSubmitting ? (
                            <span className="flex items-center gap-2">
                                <Activity className="spinner" size={20} /> Analyzing...
                            </span>
                        ) : (
                            <span className="flex items-center gap-2">
                                Analyze My Finances <ChevronRight size={20} />
                            </span>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default InputForm;
