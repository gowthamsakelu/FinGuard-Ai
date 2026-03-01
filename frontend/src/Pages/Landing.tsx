import { ArrowRight, Shield, TrendingUp, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import './Landing.css';

const Landing = () => {
    return (
        <div className="landing-page">
            <main className="hero-section">
                <motion.div
                    className="hero-content"
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                >
                    <div className="badge">New: AI Financial Stress Testing</div>
                    <h1 className="hero-title">
                        Your AI-Powered <br />
                        <span className="text-gradient">Financial Intelligence Engine</span>
                    </h1>
                    <p className="hero-subtitle">
                        FinGuard AI analyzes loans, financial risk, goals, and stock portfolios to generate smart, personalized financial strategies down to the last cent.
                    </p>
                    <div className="hero-actions">
                        <Link to="/input" className="btn-primary hero-btn">
                            Start Financial Analysis <ArrowRight size={20} />
                        </Link>
                    </div>
                </motion.div>

                <motion.div
                    className="hero-visual"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                >
                    <motion.div
                        className="glass-card mockup-card main-mockup"
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                    >
                        <div className="mockup-header">Financial Health Score</div>
                        <div className="mockup-score">92</div>
                        <div className="mockup-trend text-profit">+4 points this month</div>
                    </motion.div>
                    <motion.div
                        className="glass-card mockup-card side-mockup"
                        animate={{ y: [0, 8, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    >
                        <div className="mockup-header">Risk Level</div>
                        <div className="text-profit" style={{ fontSize: '1.25rem', fontWeight: 700 }}>Low</div>
                    </motion.div>
                </motion.div>
            </main>

            <section className="features-section">
                <h2 className="section-title">Built for Smart Investors</h2>
                <div className="features-grid">
                    <div className="feature-card">
                        <div className="feature-icon"><Zap size={24} color="var(--primary-color)" /></div>
                        <h3>AI Strategy Generation</h3>
                        <p>Our intelligent engine analyzes your debt and investments to find the optimal path to financial freedom.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon"><TrendingUp size={24} color="var(--profit-color)" /></div>
                        <h3>Portfolio Insights</h3>
                        <p>Real-time simulation of your stock portfolio and custom investments with AI-driven recommendations.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon"><Shield size={24} color="var(--primary-color)" /></div>
                        <h3>Risk Analytics</h3>
                        <p>Advanced stress testing identifies potential liquidity issues before they affect your financial health.</p>
                    </div>
                </div>
            </section>

            <footer className="landing-footer">
                <div className="footer-content">
                    <div className="footer-brand">
                        <div className="logo-icon-small"></div>
                        <span>FinGuard AI</span>
                    </div>
                    <div className="footer-links">
                        <a href="#">Terms</a>
                        <a href="#">Privacy</a>
                        <a href="#">Security</a>
                    </div>
                </div>
                <div className="footer-bottom">
                    &copy; {new Date().getFullYear()} FinGuard AI. All rights reserved.
                </div>
            </footer>
        </div>
    );
};

export default Landing;
