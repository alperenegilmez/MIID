'use client';
import React, { useState, useEffect, useMemo } from 'react';
import {
    Calculator,
    Info,
    ChevronDown,
    ChevronUp,
    HelpCircle,
    DollarSign,
    Briefcase,
    Landmark,
    ShieldCheck,
    AlertTriangle,
    BookOpen
} from 'lucide-react';

/**
 * Constants for Danish Tax System (2024/2025 Estimates)
 */
const CONSTANTS = {
    AM_BIDRAG_RATE: 0.08, // 8% Labor Market Contribution
    ATP_CONTRIBUTION: 99, // ~99 DKK fixed monthly for full-time
    STD_PERSONAL_ALLOWANCE: 4000, // Approximate monthly deduction (Fradrag) for standard earner
    TOPSKAT_THRESHOLD: 53300, // Rough monthly threshold for Top Tax (after AM-bidrag)
    RESEARCHER_TAX_RATE: 0.27, // 27% flat tax (+ AM bidrag)
    CHURCH_TAX_AVG: 0.007, // 0.7%
};

// --- Components ---

const Tooltip = ({ text }: { text: string }) => (
    <div className="group relative inline-block ml-1 align-middle">
        <HelpCircle className="w-4 h-4 text-slate-400 cursor-help" />
        <div className="invisible group-hover:visible absolute z-50 w-64 p-3 mt-2 -ml-32 text-xs text-white bg-slate-800 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            {text}
            <div className="absolute -top-1 left-1/2 -ml-1 border-4 border-transparent border-b-slate-800"></div>
        </div>
    </div>
);

const Card = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
    <div className={`bg-white rounded-xl shadow-sm border border-slate-200 ${className}`}>
        {children}
    </div>
);

const SectionHeader = ({ icon: Icon, title, subtitle }: { icon: any, title: string, subtitle?: string }) => (
    <div className="mb-6">
        <div className="flex items-center gap-2 mb-1">
            {/* Changed to Blue theme */}
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                <Icon size={20} />
            </div>
            <h2 className="text-lg font-bold text-slate-800">{title}</h2>
        </div>
        {subtitle && <p className="text-sm text-slate-500 ml-11">{subtitle}</p>}
    </div>
);

// --- Main Application ---

export default function App() {
    // --- State ---
    const [grossSalary, setGrossSalary] = useState<number>(45000);
    const [isResearcher, setIsResearcher] = useState<boolean>(false);
    const [pensionContribution, setPensionContribution] = useState<number>(0); // Employee %
    const [municipalityTax, setMunicipalityTax] = useState<number>(37); // Base tax rate (Trækprocent)
    const [monthlyDeduction, setMonthlyDeduction] = useState<number>(4800); // Fradrag
    const [payChurchTax, setPayChurchTax] = useState<boolean>(false);
    const [showAdvanced, setShowAdvanced] = useState<boolean>(false);

    // --- Calculations ---

    const results = useMemo(() => {
        const gross = grossSalary || 0;

        // 1. Pension & ATP
        const employeePensionAmount = gross * (pensionContribution / 100);
        const atp = CONSTANTS.ATP_CONTRIBUTION;

        // 2. AM-bidrag (8% Labor Market Contribution)
        const amBidrag = gross * CONSTANTS.AM_BIDRAG_RATE;

        let totalTax = 0;
        let net = 0;
        let taxableIncome = 0;
        let effectiveTaxRate = 0;

        if (isResearcher) {
            // --- Researcher Scheme ---
            const afterAmAndAtp = gross - amBidrag - atp - employeePensionAmount;
            taxableIncome = afterAmAndAtp;
            totalTax = taxableIncome * CONSTANTS.RESEARCHER_TAX_RATE;
            net = taxableIncome - totalTax;

        } else {
            // --- Standard Danish Tax System ---
            const incomeAfterAM = gross - amBidrag - atp - employeePensionAmount;

            // Topskat Check
            const topskatBase = incomeAfterAM;
            let topskatAmount = 0;
            if (topskatBase > CONSTANTS.TOPSKAT_THRESHOLD) {
                topskatAmount = (topskatBase - CONSTANTS.TOPSKAT_THRESHOLD) * 0.15;
            }

            // Regular Income Tax (A-Skat)
            const effectiveRate = municipalityTax + (payChurchTax ? 0.7 : 0);
            const taxBase = Math.max(0, incomeAfterAM - monthlyDeduction);
            const regularTax = taxBase * (effectiveRate / 100);

            totalTax = regularTax + topskatAmount;
            taxableIncome = incomeAfterAM;
            net = incomeAfterAM - totalTax;
        }

        effectiveTaxRate = gross > 0 ? ((amBidrag + totalTax) / gross) * 100 : 0;

        return {
            gross,
            amBidrag,
            atp,
            employeePensionAmount,
            taxableIncome,
            totalTax,
            net,
            effectiveTaxRate,
            isTopTax: !isResearcher && (gross - amBidrag - atp - employeePensionAmount) > CONSTANTS.TOPSKAT_THRESHOLD
        };
    }, [grossSalary, isResearcher, pensionContribution, municipalityTax, monthlyDeduction, payChurchTax]);

    // --- Handlers ---

    const formatCurrency = (val: number) => {
        return new Intl.NumberFormat('da-DK', { style: 'currency', currency: 'DKK', maximumFractionDigits: 0 }).format(val);
    };

    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-800 pb-12">
            {/* Header - Changed to Blue-700 */}
            <header className="bg-blue-700 text-white shadow-lg">
                <div className="max-w-4xl mx-auto px-4 py-8">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
                            <Calculator size={32} className="text-white" />
                        </div>
                        <h1 className="text-3xl font-bold">Danish Net Salary Calculator</h1>
                    </div>
                    {/* Changed subtitle text color to blue-100 */}
                    <p className="text-blue-100 max-w-lg">
                        Demystifying the Danish tax system. Estimate your monthly payout after A-Skat, AM-bidrag, and deductions.
                    </p>
                </div>
            </header>

            <main className="max-w-4xl mx-auto px-4 py-8 -mt-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

                    {/* LEFT COLUMN: Inputs */}
                    <div className="lg:col-span-7 space-y-6">

                        {/* Main Income Input */}
                        <Card className="p-6">
                            <SectionHeader
                                icon={Briefcase}
                                title="Income & Scheme"
                                subtitle="Your basic employment details"
                            />

                            <div className="space-y-6">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                                        Monthly Gross Salary (DKK)
                                        <Tooltip text="Your salary before any tax or pension is deducted. Often called 'Bruttoløn'." />
                                    </label>
                                    <div className="relative">
                                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">kr.</span>
                                        <input
                                            type="number"
                                            value={grossSalary}
                                            onChange={(e) => setGrossSalary(Number(e.target.value))}
                                            // Updated focus ring to blue
                                            className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg font-medium transition-all"
                                            placeholder="e.g. 45000"
                                        />
                                    </div>
                                </div>

                                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-100">
                                    <div className="flex flex-col">
                                        <span className="font-medium text-slate-700 flex items-center">
                                            Researcher Scheme
                                            <Tooltip text="Forskerskatteordningen: A flat 27% tax rate (+8% AM-bidrag) for high-income expats and researchers. Requires salary > ~75,000 DKK or specific research roles." />
                                        </span>
                                        <span className="text-xs text-slate-500">Flat 27% tax + AM-bidrag</span>
                                    </div>
                                    <button
                                        onClick={() => setIsResearcher(!isResearcher)}
                                        // Updated toggle color to blue
                                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${isResearcher ? 'bg-blue-600' : 'bg-slate-300'}`}
                                    >
                                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${isResearcher ? 'translate-x-6' : 'translate-x-1'}`} />
                                    </button>
                                </div>
                            </div>
                        </Card>

                        {/* Standard Tax Settings */}
                        {!isResearcher && (
                            <Card className="p-6">
                                <SectionHeader
                                    icon={Landmark}
                                    title="Tax Details"
                                    subtitle="Customize based on your Tax Card (Skattekort)"
                                />

                                <div className="space-y-6">
                                    {/* Tax Rate Slider */}
                                    <div>
                                        <div className="flex justify-between mb-2">
                                            <label className="text-sm font-semibold text-slate-700">
                                                Tax Rate (Trækprocent)
                                                <Tooltip text="The percentage on your tax card. Combines State (Bundskat) and Municipality (Kommuneskat) tax. Average is ~37-39%." />
                                            </label>
                                            {/* Updated badge color to blue */}
                                            <span className="text-sm font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded">{municipalityTax}%</span>
                                        </div>
                                        <input
                                            type="range"
                                            min="35"
                                            max="45"
                                            step="1"
                                            value={municipalityTax}
                                            onChange={(e) => setMunicipalityTax(Number(e.target.value))}
                                            // Updated slider accent to blue
                                            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                                        />
                                        <div className="flex justify-between text-xs text-slate-400 mt-1">
                                            <span>Low (35%)</span>
                                            <span>Avg (38%)</span>
                                            <span>High (45%)</span>
                                        </div>
                                    </div>

                                    {/* Deduction Input */}
                                    <div>
                                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                                            Monthly Deduction (Fradrag)
                                            <Tooltip text="The amount you can earn tax-free each month. Includes personal allowance (Personfradrag) and employment deduction (Beskæftigelsesfradrag). Usually between 4,000 and 8,000 DKK." />
                                        </label>
                                        <div className="relative">
                                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">kr.</span>
                                            <input
                                                type="number"
                                                value={monthlyDeduction}
                                                onChange={(e) => setMonthlyDeduction(Number(e.target.value))}
                                                // Updated focus ring
                                                className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                            />
                                        </div>
                                        <p className="text-xs text-slate-500 mt-2">
                                            Don't know? Keep the default 4,800 for a safe estimate.
                                        </p>
                                    </div>

                                    {/* Church Tax Toggle */}
                                    <div className="flex items-center gap-3 pt-2">
                                        <input
                                            type="checkbox"
                                            id="churchTax"
                                            checked={payChurchTax}
                                            onChange={(e) => setPayChurchTax(e.target.checked)}
                                            // Updated checkbox color
                                            className="w-5 h-5 text-blue-600 rounded border-slate-300 focus:ring-blue-500"
                                        />
                                        <label htmlFor="churchTax" className="text-sm text-slate-700 cursor-pointer select-none">
                                            Include Church Tax (Kirkeskat) ~0.7%
                                            <Tooltip text="Voluntary tax if you are a member of the Danish National Church (Folkekirken)." />
                                        </label>
                                    </div>
                                </div>
                            </Card>
                        )}

                        {/* Advanced Settings */}
                        <div className="border-t border-slate-200 pt-4">
                            <button
                                onClick={() => setShowAdvanced(!showAdvanced)}
                                // Updated hover color
                                className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-blue-700 transition-colors"
                            >
                                {showAdvanced ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                                {showAdvanced ? "Hide Advanced Options" : "Show Pension & ATP"}
                            </button>

                            {showAdvanced && (
                                <Card className="mt-4 p-6 bg-slate-50 border-slate-200 shadow-none">
                                    <div className="space-y-4">
                                        <div>
                                            <div className="flex justify-between mb-2">
                                                <label className="text-sm font-semibold text-slate-700">
                                                    Your Pension Contribution (%)
                                                    <Tooltip text="The percentage of salary YOU contribute. Company contribution is usually extra and not taxed on your slip." />
                                                </label>
                                                <span className="text-sm font-bold text-slate-700">{pensionContribution}%</span>
                                            </div>
                                            <input
                                                type="range"
                                                min="0"
                                                max="20"
                                                step="1"
                                                value={pensionContribution}
                                                onChange={(e) => setPensionContribution(Number(e.target.value))}
                                                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-slate-600"
                                            />
                                        </div>
                                        <div className="text-xs text-slate-500">
                                            * ATP is fixed at ~{CONSTANTS.ATP_CONTRIBUTION} DKK/month for full-time work.
                                        </div>
                                    </div>
                                </Card>
                            )}
                        </div>

                        {/* Methodology Section */}
                        <Card className="p-6 bg-blue-50 border-blue-100">
                            <SectionHeader
                                icon={BookOpen}
                                title="How is it calculated?"
                                subtitle="The math behind your paycheck (simplified)"
                            />
                            <div className="space-y-3 text-sm text-slate-700">
                                <div className="flex gap-3">
                                    <div className="font-bold text-blue-800 w-6">1.</div>
                                    <div>
                                        <span className="font-semibold block">Gross Salary (Bruttoløn)</span>
                                        We start with your monthly salary before any taxes.
                                    </div>
                                </div>

                                <div className="flex gap-3">
                                    <div className="font-bold text-blue-800 w-6">2.</div>
                                    <div>
                                        <span className="font-semibold block">AM-bidrag (8%)</span>
                                        First, 8% is deducted for the Labor Market Contribution. This is mandatory for everyone working in Denmark.
                                    </div>
                                </div>

                                <div className="flex gap-3">
                                    <div className="font-bold text-blue-800 w-6">3.</div>
                                    <div>
                                        <span className="font-semibold block">Pension & ATP</span>
                                        We subtract your own pension contribution and the fixed ATP amount (~{CONSTANTS.ATP_CONTRIBUTION} kr).
                                    </div>
                                </div>

                                {!isResearcher ? (
                                    <>
                                        <div className="flex gap-3">
                                            <div className="font-bold text-blue-800 w-6">4.</div>
                                            <div>
                                                <span className="font-semibold block">Taxable Income & Fradrag</span>
                                                From the remaining amount, we subtract your <em>Fradrag</em> (Deduction). This part of your salary is tax-free.
                                            </div>
                                        </div>
                                        <div className="flex gap-3">
                                            <div className="font-bold text-blue-800 w-6">5.</div>
                                            <div>
                                                <span className="font-semibold block">A-Skat (Income Tax)</span>
                                                We apply your tax rate (Trækprocent) to the remaining amount.
                                            </div>
                                        </div>
                                    </>
                                ) : (
                                    <div className="flex gap-3">
                                        <div className="font-bold text-blue-800 w-6">4.</div>
                                        <div>
                                            <span className="font-semibold block">Researcher Tax (27%)</span>
                                            We apply a flat 27% tax to the remaining amount. No deductions (fradrag) apply in this scheme.
                                        </div>
                                    </div>
                                )}

                                <div className="flex gap-3 pt-2 border-t border-blue-200 mt-2">
                                    <div className="font-bold text-blue-800 w-6">=</div>
                                    <div>
                                        <span className="font-bold block text-blue-800">Net Salary (Udbetalt)</span>
                                        This is the amount that hits your bank account.
                                    </div>
                                </div>
                            </div>
                        </Card>
                    </div>

                    {/* RIGHT COLUMN: Results */}
                    <div className="lg:col-span-5">
                        <div className="sticky top-6 space-y-6">

                            {/* Main Result Card */}
                            <Card className="overflow-hidden border-0 shadow-lg ring-1 ring-slate-200">
                                <div className="bg-slate-900 p-6 text-white text-center">
                                    <h3 className="text-slate-400 text-sm font-medium uppercase tracking-wider mb-2">Estimated Net Payout</h3>
                                    <div className="text-4xl font-bold tracking-tight">
                                        {formatCurrency(results.net)}
                                    </div>
                                    <div className="mt-2 text-slate-400 text-xs">
                                        Monthly | After all taxes
                                    </div>
                                </div>

                                <div className="p-6 bg-white space-y-4">
                                    {results.isTopTax && (
                                        <div className="flex items-start gap-2 p-3 bg-amber-50 text-amber-800 text-xs rounded-md border border-amber-200">
                                            <AlertTriangle size={16} className="shrink-0 mt-0.5" />
                                            <div>
                                                <strong>Topskat Alert:</strong> Your income exceeds the Top Tax threshold (~{formatCurrency(CONSTANTS.TOPSKAT_THRESHOLD)}). A higher rate applies to the excess.
                                            </div>
                                        </div>
                                    )}

                                    <div className="space-y-3">
                                        <SummaryRow
                                            label="Gross Salary"
                                            value={formatCurrency(results.gross)}
                                            bold
                                        />

                                        <div className="h-px bg-slate-100 my-2" />

                                        <SummaryRow
                                            label="AM-bidrag (8%)"
                                            value={`- ${formatCurrency(results.amBidrag)}`}
                                            isDeduction
                                            tooltip="Labor Market Contribution. Everyone pays this 8% off the top."
                                        />

                                        <SummaryRow
                                            label="ATP Contribution"
                                            value={`- ${formatCurrency(results.atp)}`}
                                            isDeduction
                                            tooltip="Small mandatory pension contribution."
                                        />

                                        {results.employeePensionAmount > 0 && (
                                            <SummaryRow
                                                label={`Pension (${pensionContribution}%)`}
                                                value={`- ${formatCurrency(results.employeePensionAmount)}`}
                                                isDeduction
                                            />
                                        )}

                                        <div className="h-px bg-slate-100 my-2" />

                                        {!isResearcher && (
                                            <SummaryRow
                                                label="Deduction (Fradrag)"
                                                value={formatCurrency(monthlyDeduction)}
                                                subtext="Not taxed"
                                                className="text-green-600"
                                                tooltip="This portion of your salary is tax-free."
                                            />
                                        )}

                                        <SummaryRow
                                            label={isResearcher ? "Researcher Tax (27%)" : `Income Tax (${municipalityTax + (payChurchTax ? 0.7 : 0)}%)`}
                                            value={`- ${formatCurrency(results.totalTax)}`}
                                            isDeduction
                                            tooltip={isResearcher ? "Flat 27% tax rate." : "A-Skat based on your taxable income after deductions."}
                                        />

                                    </div>
                                </div>

                                {/* Footer Stats */}
                                <div className="bg-slate-50 p-4 border-t border-slate-100 grid grid-cols-2 gap-4 text-center">
                                    <div>
                                        <div className="text-xs text-slate-500 mb-1">Effective Tax Rate</div>
                                        <div className="text-lg font-bold text-slate-700">{results.effectiveTaxRate.toFixed(1)}%</div>
                                    </div>
                                    <div>
                                        <div className="text-xs text-slate-500 mb-1">Yearly Net (Est.)</div>
                                        <div className="text-lg font-bold text-slate-700">{formatCurrency(results.net * 12)}</div>
                                    </div>
                                </div>
                            </Card>

                            {/* Disclaimer */}
                            <div className="text-xs text-slate-400 text-center px-4">
                                <p>
                                    <strong>Disclaimer:</strong> This is an estimation tool. Actual tax may vary due to specific municipal rates, personal deductions (debt interest, commuting), and B-indkomst. Always consult SKAT or a tax professional.
                                </p>
                            </div>

                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

// --- Sub-components ---

const SummaryRow = ({
    label,
    value,
    isDeduction = false,
    bold = false,
    subtext,
    className = "",
    tooltip
}: {
    label: string,
    value: string,
    isDeduction?: boolean,
    bold?: boolean,
    subtext?: string,
    className?: string,
    tooltip?: string
}) => (
    <div className={`flex justify-between items-start ${className}`}>
        <div className="flex flex-col">
            <span className={`text-sm flex items-center ${bold ? 'font-bold text-slate-800' : 'text-slate-600'}`}>
                {label}
                {tooltip && <Tooltip text={tooltip} />}
            </span>
            {subtext && <span className="text-xs text-slate-400 italic">{subtext}</span>}
        </div>
        <span className={`text-sm font-medium ${isDeduction ? 'text-red-600' : 'text-slate-800'}`}>
            {value}
        </span>
    </div>
);
