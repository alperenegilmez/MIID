'use client';
import React, { useState, useEffect, useMemo } from 'react';
import {
    Calculator,
    Users,
    Home,
    Car,
    ShoppingCart,
    Zap,
    Shield,
    Coffee,
    Info,
    DollarSign,
    Baby,
    LucideIcon
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend } from 'recharts';

// --- Interfaces ---

interface Translation {
    title: string;
    subtitle: string;
    incomeSection: string;
    adult1: string;
    adult2: string;
    familySection: string;
    adults: string;
    children: string;
    houseSize: string;
    rentLabel: string;
    location: string;
    loc_cph: string;
    loc_major: string;
    loc_other: string;
    lifestyleSection: string;
    cars: string;
    foodBudget: string;
    foodLabel: string;
    leisureLabel: string;
    budget_low: string;
    budget_med: string;
    budget_high: string;
    results: string;
    netIncome: string;
    totalExpenses: string;
    balance: string;
    breakdown: string;
    taxDetails: string;
    tax_gross: string;
    tax_am: string;
    tax_base: string;
    tax_top: string;
    tax_net: string;
    cat_housing: string;
    cat_utilities: string;
    cat_food: string;
    cat_transport: string;
    cat_insurance: string;
    cat_institutions: string;
    cat_leisure: string;
    desc_housing: string;
    desc_utilities: string;
    desc_food: string;
    desc_transport: string;
    desc_institutions: string;
    currency: string;
    disclaimer: string;
}

interface Translations {
    [key: string]: Translation;
}

interface TaxResult {
    gross: number;
    am: number;
    baseTax: number;
    topTax: number;
    net: number;
}

interface Expenses {
    housing: number;
    utilities: number;
    food: number;
    transport: number;
    insurance: number;
    institutions: number;
    leisure: number;
    total: number;
}

type LocationType = 'cph' | 'major' | 'other';
type BudgetLevelType = 'low' | 'med' | 'high';

interface Inputs {
    salary1: number;
    salary2: number;
    adults: number;
    children: number;
    houseSize: number;
    location: LocationType;
    rent: number;
    cars: number;
    budgetLevel: BudgetLevelType;
    foodBudget: number;
    leisureBudget: number;
}

// --- Localization Data ---
const translations: Translations = {
    en: {
        title: "DK Cost of Living",
        subtitle: "For White Collar Families in Denmark (2025 Est.)",
        incomeSection: "Household Income",
        adult1: "Adult 1 Gross Salary (Monthly)",
        adult2: "Adult 2 Gross Salary (Monthly)",
        familySection: "Family & Housing",
        adults: "Adults",
        children: "Children (0-17)",
        houseSize: "House Size (m²)",
        rentLabel: "Monthly Housing Cost",
        location: "Location",
        loc_cph: "Copenhagen (Capital)",
        loc_major: "Major City (Aarhus/Odense)",
        loc_other: "Other / Rural",
        lifestyleSection: "Lifestyle & Assets",
        cars: "Cars Owned",
        foodBudget: "Food Budget Level",
        foodLabel: "Monthly Food & Household",
        leisureLabel: "Monthly Leisure & Misc",
        budget_low: "Thrifty",
        budget_med: "Average",
        budget_high: "Premium",
        results: "Monthly Overview",
        netIncome: "Total Net Income",
        totalExpenses: "Total Expenses",
        balance: "Disposable Balance",
        breakdown: "Expense Breakdown",
        taxDetails: "Tax Details",
        tax_gross: "Gross",
        tax_am: "AM-Bidrag (8%)",
        tax_base: "A-Tax (State + Muni)",
        tax_top: "Top Tax (15%)",
        tax_net: "Net Payout",
        cat_housing: "Housing (Rent/Mortgage)",
        cat_utilities: "Utilities (Heat/Elec/Water)",
        cat_food: "Groceries & Household",
        cat_transport: "Transport (Car/Public)",
        cat_insurance: "Insurances",
        cat_institutions: "Childcare/Institutions",
        cat_leisure: "Leisure & Misc",
        desc_housing: "Est. based on m² & location",
        desc_utilities: "Avg. 25 DKK/m²",
        desc_food: "Per person scaling",
        desc_transport: "Green tax, fuel, or commuter cards",
        desc_institutions: "Daycare/Kindergarten avg.",
        currency: "DKK",
        disclaimer: "Estimates only. Actual taxes and costs vary by specific municipality and personal circumstances."
    },
    da: {
        title: "DK Leveomkostninger",
        subtitle: "For funktionærfamilier i Danmark (2025 Est.)",
        incomeSection: "Husstandsindkomst",
        adult1: "Voksen 1 Bruttoløn (Månedlig)",
        adult2: "Voksen 2 Bruttoløn (Månedlig)",
        familySection: "Familie & Bolig",
        adults: "Voksne",
        children: "Børn (0-17)",
        houseSize: "Boligstørrelse (m²)",
        rentLabel: "Månedlig Boligudgift",
        location: "Lokation",
        loc_cph: "København (Hovedstaden)",
        loc_major: "Større by (Aarhus/Odense)",
        loc_other: "Andet / Landdistrikt",
        lifestyleSection: "Livsstil & Aktiver",
        cars: "Biler ejet",
        foodBudget: "Madbudget Niveau",
        foodLabel: "Månedligt Mad & Husholdning",
        leisureLabel: "Månedligt Fritid & Diverse",
        budget_low: "Sparsommelig",
        budget_med: "Gennemsnit",
        budget_high: "Premium",
        results: "Månedligt Overblik",
        netIncome: "Samlet Nettoindkomst",
        totalExpenses: "Samlede Udgifter",
        balance: "Rådighedsbeløb",
        breakdown: "Udgiftsfordeling",
        taxDetails: "Skatte detaljer",
        tax_gross: "Brutto",
        tax_am: "AM-Bidrag (8%)",
        tax_base: "A-Skat (Kommune + Bund)",
        tax_top: "Topskat (15%)",
        tax_net: "Udbetalt",
        cat_housing: "Bolig (Leje/Lån)",
        cat_utilities: "Forbrug (Varme/El/Vand)",
        cat_food: "Mad & Husholdning",
        cat_transport: "Transport (Bil/Offentlig)",
        cat_insurance: "Forsikringer",
        cat_institutions: "Institutioner",
        cat_leisure: "Fritid & Diverse",
        desc_housing: "Est. baseret på m² & lokation",
        desc_utilities: "Gns. 25 DKK/m²",
        desc_food: "Skalering per person",
        desc_transport: "Grøn ejerafgift, brændstof el. pendlerkort",
        desc_institutions: "Vuggestue/Børnehave gns.",
        currency: "DKK",
        disclaimer: "Kun estimater. Faktiske skatter og omkostninger varierer efter kommune og personlige forhold."
    },
    tr: {
        title: "Danimarka Yaşam Maliyeti",
        subtitle: "Beyaz Yakalı Aileler İçin (2025 Tahmini)",
        incomeSection: "Hane Halkı Geliri",
        adult1: "Yetişkin 1 Brüt Maaş (Aylık)",
        adult2: "Yetişkin 2 Brüt Maaş (Aylık)",
        familySection: "Aile & Konut",
        adults: "Yetişkinler",
        children: "Çocuklar (0-17)",
        houseSize: "Evin Büyüklüğü (m²)",
        rentLabel: "Aylık Konut Gideri",
        location: "Konum",
        loc_cph: "Kopenhag (Başkent)",
        loc_major: "Büyük Şehir (Aarhus/Odense)",
        loc_other: "Diğer / Kırsal",
        lifestyleSection: "Yaşam Tarzı & Varlıklar",
        cars: "Sahip Olunan Araç",
        foodBudget: "Gıda Bütçesi Seviyesi",
        foodLabel: "Aylık Mutfak & Ev Gideri",
        leisureLabel: "Aylık Eğlence & Diğer",
        budget_low: "Tasarruflu",
        budget_med: "Ortalama",
        budget_high: "Lüks",
        results: "Aylık Genel Bakış",
        netIncome: "Toplam Net Gelir",
        totalExpenses: "Toplam Giderler",
        balance: "Kalan Tutar",
        breakdown: "Gider Dağılımı",
        taxDetails: "Vergi Detayları",
        tax_gross: "Brüt",
        tax_am: "AM-Katkısı (%8)",
        tax_base: "A-Vergisi (Belediye + Devlet)",
        tax_top: "Üst Vergi (%15)",
        tax_net: "Net Ödenen",
        cat_housing: "Konut (Kira/Mortgage)",
        cat_utilities: "Faturalar (Isınma/Elektrik/Su)",
        cat_food: "Market & Ev İhtiyaçları",
        cat_transport: "Ulaşım (Araba/Toplu Taşıma)",
        cat_insurance: "Sigortalar",
        cat_institutions: "Kreş/Okul",
        cat_leisure: "Eğlence & Diğer",
        desc_housing: "m² ve konuma göre tahmini",
        desc_utilities: "Ort. 25 DKK/m²",
        desc_food: "Kişi başı hesaplama",
        desc_transport: "Vergi, yakıt veya ulaşım kartı",
        desc_institutions: "Kreş/Anaokulu ortalaması",
        currency: "DKK",
        disclaimer: "Sadece tahminlerdir. Gerçek vergiler ve maliyetler belediyeye ve kişisel durumlara göre değişir."
    },
    es: {
        title: "Costo de Vida en DK",
        subtitle: "Para Familias Profesionales (Est. 2025)",
        incomeSection: "Ingresos del Hogar",
        adult1: "Adulto 1 Salario Bruto (Mensual)",
        adult2: "Adulto 2 Salario Bruto (Mensual)",
        familySection: "Familia y Vivienda",
        adults: "Adultos",
        children: "Niños (0-17)",
        houseSize: "Tamaño Casa (m²)",
        rentLabel: "Costo de Vivienda Mensual",
        location: "Ubicación",
        loc_cph: "Copenhague (Capital)",
        loc_major: "Ciudad Grande (Aarhus/Odense)",
        loc_other: "Otras / Rural",
        lifestyleSection: "Estilo de Vida y Activos",
        cars: "Coches en Propiedad",
        foodBudget: "Nivel Presupuesto Comida",
        foodLabel: "Comida y Hogar Mensual",
        leisureLabel: "Ocio y Varios Mensual",
        budget_low: "Económico",
        budget_med: "Promedio",
        budget_high: "Premium",
        results: "Resumen Mensual",
        netIncome: "Ingreso Neto Total",
        totalExpenses: "Gastos Totales",
        balance: "Balance Disponible",
        breakdown: "Desglose de Gastos",
        taxDetails: "Detalles de Impuestos",
        tax_gross: "Bruto",
        tax_am: "AM-Bidrag (8%)",
        tax_base: "Impuesto A (Muni + Base)",
        tax_top: "Impuesto Superior (15%)",
        tax_net: "Neto a Pagar",
        cat_housing: "Vivienda (Alquiler/Hipoteca)",
        cat_utilities: "Servicios (Calefacción/Luz)",
        cat_food: "Comestibles y Hogar",
        cat_transport: "Transporte (Coche/Público)",
        cat_insurance: "Seguros",
        cat_institutions: "Guardería/Instituciones",
        cat_leisure: "Ocio y Varios",
        desc_housing: "Est. basado en m² y ubicación",
        desc_utilities: "Prom. 25 DKK/m²",
        desc_food: "Escalado por persona",
        desc_transport: "Impuestos, gasolina o abonos",
        desc_institutions: "Promedio guardería/jardín",
        currency: "DKK",
        disclaimer: "Solo estimaciones. Los impuestos y costos reales varían según el municipio y las circunstancias personales."
    }
};

// --- Constants & Configuration ---

// Tax Constants 2025 (Estimates)
const TAX_CONSTANTS = {
    AM_BIDRAG_RATE: 0.08,
    PERSONAL_ALLOWANCE: 51600 / 12, // Monthly (approx 4300)
    BOTTOM_TAX_RATE: 0.1206, // Bundskat
    MUNICIPAL_TAX_AVG: 0.25, // Average Kommuneskat
    TOP_TAX_THRESHOLD: 611800 / 12, // Monthly limit after AM-bidrag (approx 50,983)
    TOP_TAX_RATE: 0.15,
    EMPLOYMENT_DEDUCTION_MAX: 45100 / 12, // Beskæftigelsesfradrag (approx) - Simplified logic
    EMPLOYMENT_DEDUCTION_RATE: 0.1065,
};

interface CostStructure {
    RENT_BASE_SQM: {
        [key in LocationType]: number;
    };
    UTILITIES_SQM: number;
    INTERNET_BASE: number;
    FOOD_ADULT: { [key in BudgetLevelType]: number };
    FOOD_CHILD: { [key in BudgetLevelType]: number };
    INSURANCE_INDBO: number;
    INSURANCE_ACCIDENT: number;
    INSURANCE_AKASSE: number;
    INSURANCE_CAR: number;
    TRANSPORT_PUBLIC: number;
    TRANSPORT_CAR_OPS: number;
    CHILDCARE_0_2: number;
    CHILDCARE_3_6: number;
    CHILDCARE_SCHOOL: number;
    LEISURE_ADULT: { [key in BudgetLevelType]: number };
    LEISURE_CHILD: { [key in BudgetLevelType]: number };
}

// Cost Constants
const COSTS: CostStructure = {
    RENT_BASE_SQM: {
        cph: 195,    // Expensive capital
        major: 145,  // Aarhus, Odense
        other: 100   // Rural/Smaller towns
    },
    UTILITIES_SQM: 25, // Heat, electric, water per sqm
    INTERNET_BASE: 350,

    FOOD_ADULT: { low: 2000, med: 3000, high: 4500 },
    FOOD_CHILD: { low: 1200, med: 1800, high: 2500 },

    INSURANCE_INDBO: 200, // Contents
    INSURANCE_ACCIDENT: 180, // Per person
    INSURANCE_AKASSE: 500, // Union/A-kasse per adult
    INSURANCE_CAR: 600, // Monthly avg

    TRANSPORT_PUBLIC: 700, // Commuter card avg
    TRANSPORT_CAR_OPS: 3500, // Fuel, Green Tax, Maintenance, Depreciation (Simplified)

    CHILDCARE_0_2: 3800, // Vuggestue (heavily subsidized but still cost)
    CHILDCARE_3_6: 2200, // Børnehave
    CHILDCARE_SCHOOL: 1200, // SFO (After school)

    LEISURE_ADULT: { low: 1000, med: 2500, high: 4500 },
    LEISURE_CHILD: { low: 500, med: 1000, high: 2000 },
};

const COLORS: string[] = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#6366f1'];

const App: React.FC = () => {
    // --- State ---
    const [lang, setLang] = useState<string>('en');
    const t: Translation = translations[lang];

    const [inputs, setInputs] = useState<Inputs>({
        salary1: 55000,
        salary2: 0,
        adults: 1,
        children: 0,
        houseSize: 85,
        location: 'cph',
        rent: 16575, // Initial calc: 85 * 195
        cars: 0,
        budgetLevel: 'med',
        foodBudget: 3000, // Initial calc: 1 * 3000
        leisureBudget: 2500, // Initial calc: 1 * 2500
    });

    // --- Effects ---

    // Update rent estimate when location or house size changes
    useEffect(() => {
        const estimatedRent = inputs.houseSize * COSTS.RENT_BASE_SQM[inputs.location];
        setInputs(prev => ({
            ...prev,
            rent: estimatedRent
        }));
    }, [inputs.houseSize, inputs.location]);

    // Update food & leisure estimates when family size or budget level changes
    useEffect(() => {
        // Food Calc
        const foodAdults = inputs.adults * COSTS.FOOD_ADULT[inputs.budgetLevel];
        const foodKids = inputs.children * COSTS.FOOD_CHILD[inputs.budgetLevel];

        // Leisure Calc
        const leisureAdults = inputs.adults * COSTS.LEISURE_ADULT[inputs.budgetLevel];
        const leisureKids = inputs.children * COSTS.LEISURE_CHILD[inputs.budgetLevel];

        setInputs(prev => ({
            ...prev,
            foodBudget: foodAdults + foodKids,
            leisureBudget: leisureAdults + leisureKids
        }));
    }, [inputs.adults, inputs.children, inputs.budgetLevel]);


    // --- Calculations ---

    // Tax Calculation Function (Single Person)
    const calculateTax = (gross: number): TaxResult => {
        if (gross <= 0) return { gross: 0, am: 0, baseTax: 0, topTax: 0, net: 0 };

        const amBidrag = gross * TAX_CONSTANTS.AM_BIDRAG_RATE;
        const incomeAfterAm = gross - amBidrag;

        // Deductions (Simplified)
        // Employment deduction (Beskæftigelsesfradrag)
        let employmentDed = gross * TAX_CONSTANTS.EMPLOYMENT_DEDUCTION_RATE;
        if (employmentDed > TAX_CONSTANTS.EMPLOYMENT_DEDUCTION_MAX) employmentDed = TAX_CONSTANTS.EMPLOYMENT_DEDUCTION_MAX;

        // Total Taxable Base Deductions
        const totalDeductions = TAX_CONSTANTS.PERSONAL_ALLOWANCE + employmentDed;

        // A-Tax Base (Income after AM - Deductions)
        // Note: In DK, personfradrag is strictly a deduction of the tax base for bund/kommuneskat
        const taxBase = Math.max(0, incomeAfterAm - totalDeductions);
        const baseTaxRate = TAX_CONSTANTS.BOTTOM_TAX_RATE + TAX_CONSTANTS.MUNICIPAL_TAX_AVG;
        const baseTax = taxBase * baseTaxRate;

        // Top Tax
        const topTaxBase = Math.max(0, incomeAfterAm - TAX_CONSTANTS.TOP_TAX_THRESHOLD);
        const topTax = topTaxBase * TAX_CONSTANTS.TOP_TAX_RATE;

        const totalTax = amBidrag + baseTax + topTax;
        const net = gross - totalTax;

        return { gross, am: amBidrag, baseTax, topTax, net };
    };

    const tax1 = useMemo<TaxResult>(() => calculateTax(inputs.salary1), [inputs.salary1]);
    const tax2 = useMemo<TaxResult>(() => (inputs.adults > 1 ? calculateTax(inputs.salary2) : { gross: 0, am: 0, baseTax: 0, topTax: 0, net: 0 }), [inputs.salary2, inputs.adults]);

    const totalNetIncome = tax1.net + tax2.net;

    // Expense Calculation
    const expenses = useMemo<Expenses>(() => {
        // Housing (Now uses state 'rent' which can be overridden)
        const rent = inputs.rent;

        // Utilities
        const utilities = (inputs.houseSize * COSTS.UTILITIES_SQM) + COSTS.INTERNET_BASE + (inputs.adults * 100); // +mobile plans

        // Food (Now uses state 'foodBudget' which can be overridden)
        const food = inputs.foodBudget;

        // Transport
        let transport = 0;
        if (inputs.cars > 0) {
            transport += inputs.cars * COSTS.TRANSPORT_CAR_OPS;
            // If adults > cars, remaining adults take public
            if (inputs.adults > inputs.cars) {
                transport += (inputs.adults - inputs.cars) * COSTS.TRANSPORT_PUBLIC;
            }
        } else {
            transport += inputs.adults * COSTS.TRANSPORT_PUBLIC;
        }
        // Kids transport (youth card approx half price or bike)
        transport += inputs.children * 200;

        // Insurance
        const insFamily = COSTS.INSURANCE_INDBO;
        const insPersonal = (inputs.adults + inputs.children) * COSTS.INSURANCE_ACCIDENT;
        const insWork = inputs.adults * COSTS.INSURANCE_AKASSE;
        const insCar = inputs.cars * COSTS.INSURANCE_CAR;
        const insurance = insFamily + insPersonal + insWork + insCar;

        // Institutions (Simplification: Average out age of kids)
        const institutions = inputs.children * 2400;

        // Leisure (Now uses state 'leisureBudget' which can be overridden)
        const leisure = inputs.leisureBudget;

        return {
            housing: rent,
            utilities,
            food,
            transport,
            insurance,
            institutions,
            leisure,
            total: rent + utilities + food + transport + insurance + institutions + leisure
        };
    }, [inputs]);

    const balance = totalNetIncome - expenses.total;

    // Chart Data
    const chartData = [
        { name: t.cat_housing, value: expenses.housing },
        { name: t.cat_food, value: expenses.food },
        { name: t.cat_transport, value: expenses.transport },
        { name: t.cat_utilities, value: expenses.utilities },
        { name: t.cat_institutions, value: expenses.institutions },
        { name: t.cat_insurance, value: expenses.insurance },
        { name: t.cat_leisure, value: expenses.leisure },
    ].filter(d => d.value > 0);


    // --- Handlers ---
    const handleInputChange = (field: keyof Inputs, value: number | string) => {
        setInputs(prev => {
            const updates: Partial<Inputs> = { [field]: value };
            // Logic guards
            if (field === 'adults' && value === 1) updates.salary2 = 0;
            return { ...prev, ...updates };
        });
    };

    return (
        <div className="min-h-screen bg-gray-50 text-slate-800 font-sans p-4 md:p-8">

            {/* Header & Language Switcher */}
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-2">
                        <Calculator className="w-8 h-8 text-blue-600" />
                        {t.title}
                    </h1>
                    <p className="text-slate-500">{t.subtitle}</p>
                </div>

                <div className="flex bg-white rounded-lg shadow-sm p-1 border border-gray-200">
                    {['en', 'da', 'tr', 'es'].map((l) => (
                        <button
                            key={l}
                            onClick={() => setLang(l)}
                            className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors uppercase ${lang === l
                                ? 'bg-blue-600 text-white shadow-sm'
                                : 'text-slate-500 hover:bg-gray-100'
                                }`}
                        >
                            {l}
                        </button>
                    ))}
                </div>
            </div>

            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">

                {/* --- Left Column: Inputs --- */}
                <div className="lg:col-span-5 space-y-6">

                    {/* Income Section */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                        <div className="bg-blue-50/50 p-4 border-b border-gray-100 flex items-center gap-2">
                            <DollarSign className="w-5 h-5 text-blue-600" />
                            <h2 className="font-semibold text-slate-800">{t.incomeSection}</h2>
                        </div>
                        <div className="p-5 space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">{t.adult1}</label>
                                <div className="relative">
                                    <input
                                        type="range"
                                        min="20000"
                                        max="150000"
                                        step="1000"
                                        value={inputs.salary1}
                                        onChange={(e) => handleInputChange('salary1', parseInt(e.target.value))}
                                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                                    />
                                    <div className="mt-2 flex justify-between items-center">
                                        <span className="text-xs text-gray-400">20k</span>
                                        <div className="flex items-center gap-1 border border-gray-300 rounded px-2 py-1 bg-white">
                                            <span className="text-sm font-bold text-blue-600">{inputs.salary1.toLocaleString()}</span>
                                            <span className="text-xs text-gray-500">{t.currency}</span>
                                        </div>
                                        <span className="text-xs text-gray-400">150k</span>
                                    </div>
                                </div>
                            </div>

                            {inputs.adults > 1 && (
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">{t.adult2}</label>
                                    <div className="relative">
                                        <input
                                            type="range"
                                            min="0"
                                            max="150000"
                                            step="1000"
                                            value={inputs.salary2}
                                            onChange={(e) => handleInputChange('salary2', parseInt(e.target.value))}
                                            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                                        />
                                        <div className="mt-2 flex justify-between items-center">
                                            <span className="text-xs text-gray-400">0</span>
                                            <div className="flex items-center gap-1 border border-gray-300 rounded px-2 py-1 bg-white">
                                                <span className="text-sm font-bold text-blue-600">{inputs.salary2.toLocaleString()}</span>
                                                <span className="text-xs text-gray-500">{t.currency}</span>
                                            </div>
                                            <span className="text-xs text-gray-400">150k</span>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Family & Housing */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                        <div className="bg-emerald-50/50 p-4 border-b border-gray-100 flex items-center gap-2">
                            <Users className="w-5 h-5 text-emerald-600" />
                            <h2 className="font-semibold text-slate-800">{t.familySection}</h2>
                        </div>
                        <div className="p-5 space-y-5">

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">{t.adults}</label>
                                    <div className="flex items-center gap-3">
                                        <button
                                            onClick={() => handleInputChange('adults', 1)}
                                            className={`flex-1 py-2 rounded-md border text-sm font-medium ${inputs.adults === 1 ? 'bg-emerald-50 border-emerald-500 text-emerald-700' : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'}`}
                                        >1</button>
                                        <button
                                            onClick={() => handleInputChange('adults', 2)}
                                            className={`flex-1 py-2 rounded-md border text-sm font-medium ${inputs.adults === 2 ? 'bg-emerald-50 border-emerald-500 text-emerald-700' : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'}`}
                                        >2</button>
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">{t.children}</label>
                                    <div className="flex items-center gap-2">
                                        <button onClick={() => handleInputChange('children', Math.max(0, inputs.children - 1))} className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600">-</button>
                                        <span className="flex-1 text-center font-bold text-slate-800">{inputs.children}</span>
                                        <button onClick={() => handleInputChange('children', inputs.children + 1)} className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600">+</button>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">{t.location}</label>
                                <div className="grid grid-cols-1 gap-2">
                                    {[
                                        { id: 'cph', label: t.loc_cph },
                                        { id: 'major', label: t.loc_major },
                                        { id: 'other', label: t.loc_other }
                                    ].map((loc) => (
                                        <button
                                            key={loc.id}
                                            onClick={() => handleInputChange('location', loc.id)}
                                            className={`text-left px-4 py-2 rounded-lg border text-sm transition-all ${inputs.location === loc.id
                                                ? 'bg-emerald-50 border-emerald-500 ring-1 ring-emerald-500 text-emerald-900'
                                                : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
                                                }`}
                                        >
                                            {loc.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">{t.houseSize}</label>
                                <div className="flex items-center gap-4">
                                    <input
                                        type="range"
                                        min="30"
                                        max="250"
                                        step="5"
                                        value={inputs.houseSize}
                                        onChange={(e) => handleInputChange('houseSize', parseInt(e.target.value))}
                                        className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                                    />
                                    <div className="w-20 text-right font-mono text-sm font-bold text-slate-700 bg-gray-100 px-2 py-1 rounded">
                                        {inputs.houseSize} m²
                                    </div>
                                </div>
                            </div>

                            <div className="pt-2 border-t border-gray-100">
                                <label className="block text-sm font-medium text-slate-700 mb-1">{t.rentLabel}</label>
                                <div className="relative">
                                    <input
                                        type="range"
                                        min="2000"
                                        max="40000"
                                        step="500"
                                        value={inputs.rent}
                                        onChange={(e) => handleInputChange('rent', parseInt(e.target.value))}
                                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                                    />
                                    <div className="mt-2 flex justify-between items-center">
                                        <span className="text-xs text-gray-400">2k</span>
                                        <div className="flex items-center gap-1 border border-gray-300 rounded px-2 py-1 bg-white">
                                            <span className="text-sm font-bold text-emerald-600">{inputs.rent.toLocaleString()}</span>
                                            <span className="text-xs text-gray-500">{t.currency}</span>
                                        </div>
                                        <span className="text-xs text-gray-400">40k</span>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>

                    {/* Lifestyle */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                        <div className="bg-purple-50/50 p-4 border-b border-gray-100 flex items-center gap-2">
                            <Coffee className="w-5 h-5 text-purple-600" />
                            <h2 className="font-semibold text-slate-800">{t.lifestyleSection}</h2>
                        </div>
                        <div className="p-5 space-y-5">

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">{t.cars}</label>
                                <div className="flex items-center gap-4 bg-gray-50 p-1 rounded-lg border border-gray-200">
                                    {[0, 1, 2].map(num => (
                                        <button
                                            key={num}
                                            onClick={() => handleInputChange('cars', num)}
                                            className={`flex-1 py-1.5 rounded-md text-sm font-medium transition-all ${inputs.cars === num
                                                ? 'bg-white shadow text-purple-600'
                                                : 'text-gray-500 hover:text-gray-700'
                                                }`}
                                        >
                                            {num}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">{t.foodBudget}</label>
                                <div className="flex items-center gap-4 bg-gray-50 p-1 rounded-lg border border-gray-200">
                                    {[
                                        { id: 'low', label: t.budget_low },
                                        { id: 'med', label: t.budget_med },
                                        { id: 'high', label: t.budget_high }
                                    ].map(lvl => (
                                        <button
                                            key={lvl.id}
                                            onClick={() => handleInputChange('budgetLevel', lvl.id as BudgetLevelType)}
                                            className={`flex-1 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-all ${inputs.budgetLevel === lvl.id
                                                ? 'bg-white shadow text-purple-600'
                                                : 'text-gray-500 hover:text-gray-700'
                                                }`}
                                        >
                                            {lvl.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="pt-2 border-t border-gray-100">
                                <label className="block text-sm font-medium text-slate-700 mb-1">{t.foodLabel}</label>
                                <div className="relative">
                                    <input
                                        type="range"
                                        min="1000"
                                        max="20000"
                                        step="250"
                                        value={inputs.foodBudget}
                                        onChange={(e) => handleInputChange('foodBudget', parseInt(e.target.value))}
                                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                                    />
                                    <div className="mt-2 flex justify-between items-center">
                                        <span className="text-xs text-gray-400">1k</span>
                                        <div className="flex items-center gap-1 border border-gray-300 rounded px-2 py-1 bg-white">
                                            <span className="text-sm font-bold text-purple-600">{inputs.foodBudget.toLocaleString()}</span>
                                            <span className="text-xs text-gray-500">{t.currency}</span>
                                        </div>
                                        <span className="text-xs text-gray-400">20k</span>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-2 border-t border-gray-100">
                                <label className="block text-sm font-medium text-slate-700 mb-1">{t.leisureLabel}</label>
                                <div className="relative">
                                    <input
                                        type="range"
                                        min="500"
                                        max="20000"
                                        step="250"
                                        value={inputs.leisureBudget}
                                        onChange={(e) => handleInputChange('leisureBudget', parseInt(e.target.value))}
                                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                                    />
                                    <div className="mt-2 flex justify-between items-center">
                                        <span className="text-xs text-gray-400">0.5k</span>
                                        <div className="flex items-center gap-1 border border-gray-300 rounded px-2 py-1 bg-white">
                                            <span className="text-sm font-bold text-purple-600">{inputs.leisureBudget.toLocaleString()}</span>
                                            <span className="text-xs text-gray-500">{t.currency}</span>
                                        </div>
                                        <span className="text-xs text-gray-400">20k</span>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>

                </div>

                {/* --- Right Column: Results --- */}
                <div className="lg:col-span-7 space-y-6">

                    {/* Main Financial Summary */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-blue-500">
                            <div className="text-xs text-slate-500 uppercase tracking-wide font-semibold mb-1">{t.netIncome}</div>
                            <div className="text-2xl font-bold text-slate-900">{totalNetIncome.toLocaleString()} <span className="text-sm font-normal text-slate-400">{t.currency}</span></div>
                        </div>
                        <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-red-500">
                            <div className="text-xs text-slate-500 uppercase tracking-wide font-semibold mb-1">{t.totalExpenses}</div>
                            <div className="text-2xl font-bold text-slate-900">{expenses.total.toLocaleString()} <span className="text-sm font-normal text-slate-400">{t.currency}</span></div>
                        </div>
                        <div className={`p-4 rounded-xl shadow-sm border-l-4 ${balance >= 0 ? 'bg-emerald-50 border-emerald-500' : 'bg-red-50 border-red-500'}`}>
                            <div className={`text-xs uppercase tracking-wide font-semibold mb-1 ${balance >= 0 ? 'text-emerald-700' : 'text-red-700'}`}>{t.balance}</div>
                            <div className={`text-2xl font-bold ${balance >= 0 ? 'text-emerald-800' : 'text-red-800'}`}>{balance.toLocaleString()} <span className="text-sm font-normal opacity-70">{t.currency}</span></div>
                        </div>
                    </div>

                    {/* Breakdown Chart */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                        <h3 className="text-lg font-bold text-slate-800 mb-4">{t.breakdown}</h3>
                        <div className="h-64 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={chartData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={50}
                                        outerRadius={70}
                                        paddingAngle={5}
                                        dataKey="value"
                                        label={({ percent }: { percent?: number }) => `${((percent || 0) * 100).toFixed(0)}%`}
                                    >
                                        {chartData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <RechartsTooltip
                                        formatter={(value: number) => `${value.toLocaleString()} ${t.currency}`}
                                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                    />
                                    <Legend />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Detailed Expense List */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                        <div className="grid grid-cols-1 divide-y divide-gray-100">
                            {([
                                { icon: Home, label: t.cat_housing, sub: t.desc_housing, val: expenses.housing },
                                { icon: Zap, label: t.cat_utilities, sub: t.desc_utilities, val: expenses.utilities },
                                { icon: ShoppingCart, label: t.cat_food, sub: t.desc_food, val: expenses.food },
                                { icon: Car, label: t.cat_transport, sub: t.desc_transport, val: expenses.transport },
                                { icon: Baby, label: t.cat_institutions, sub: t.desc_institutions, val: expenses.institutions },
                                { icon: Shield, label: t.cat_insurance, sub: '', val: expenses.insurance },
                                { icon: Coffee, label: t.cat_leisure, sub: '', val: expenses.leisure },
                            ] as { icon: LucideIcon, label: string, sub: string, val: number }[]).map((item, idx) => (
                                <div key={idx} className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-gray-100 rounded-lg text-gray-600">
                                            <item.icon className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <div className="font-medium text-slate-800">{item.label}</div>
                                            {item.sub && <div className="text-xs text-slate-400">{item.sub}</div>}
                                        </div>
                                    </div>
                                    <div className="font-bold text-slate-700">{item.val.toLocaleString()} {t.currency}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Tax Breakdown Table */}
                    <div className="bg-slate-900 text-slate-200 rounded-xl shadow-sm overflow-hidden p-6">
                        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                            <Info className="w-5 h-5" />
                            {t.taxDetails}
                        </h3>

                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b border-slate-700">
                                        <th className="text-left py-2 font-medium text-slate-400">Person</th>
                                        <th className="text-right py-2 font-medium text-slate-400">{t.tax_gross}</th>
                                        <th className="text-right py-2 font-medium text-slate-400">{t.tax_am}</th>
                                        <th className="text-right py-2 font-medium text-slate-400">{t.tax_base}</th>
                                        <th className="text-right py-2 font-medium text-slate-400">{t.tax_top}</th>
                                        <th className="text-right py-2 font-bold text-white">{t.tax_net}</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-800">
                                    <tr>
                                        <td className="py-3">Adult 1</td>
                                        <td className="text-right">{tax1.gross.toLocaleString()}</td>
                                        <td className="text-right text-red-300">-{Math.round(tax1.am).toLocaleString()}</td>
                                        <td className="text-right text-red-300">-{Math.round(tax1.baseTax).toLocaleString()}</td>
                                        <td className="text-right text-red-300">-{Math.round(tax1.topTax).toLocaleString()}</td>
                                        <td className="text-right font-bold text-emerald-400">{Math.round(tax1.net).toLocaleString()}</td>
                                    </tr>
                                    {inputs.adults > 1 && (
                                        <tr>
                                            <td className="py-3">Adult 2</td>
                                            <td className="text-right">{tax2.gross.toLocaleString()}</td>
                                            <td className="text-right text-red-300">-{Math.round(tax2.am).toLocaleString()}</td>
                                            <td className="text-right text-red-300">-{Math.round(tax2.baseTax).toLocaleString()}</td>
                                            <td className="text-right text-red-300">-{Math.round(tax2.topTax).toLocaleString()}</td>
                                            <td className="text-right font-bold text-emerald-400">{Math.round(tax2.net).toLocaleString()}</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        <div className="mt-4 pt-4 border-t border-slate-800 text-xs text-slate-500 italic">
                            {t.disclaimer}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default App;