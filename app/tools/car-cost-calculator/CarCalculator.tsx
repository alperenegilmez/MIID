'use client';
import React, { useState, useEffect, useMemo } from 'react';
import { Car, PiggyBank, TrendingDown, Info, AlertCircle, CheckCircle2, RefreshCcw, Zap, Fuel, Battery, Printer, BookOpen, RotateCcw } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer, BarChart, Bar, ReferenceDot, Label } from 'recharts';

// --- Type Definitions ---

type Language = 'en' | 'da' | 'tr' | 'es';
type SegmentKey = 'small' | 'medium' | 'premium';
type PowertrainKey = 'ev' | 'hybrid' | 'ice';

interface SegmentData {
    labelKey: string;
    baseBuyPrice: number;
    baseLeaseMonthly: number;
    baseLeaseDownpayment: number;
    insurance: number;
    examples?: string;
}

interface PowertrainData {
    labelKey: string;
    tax: number;
    depreciationFirst: number;
    depreciationSub: number;
    priceMod: number;
    leaseMod: number;
}

// --- Translations ---
const TRANSLATIONS = {
    en: {
        title: "Buy or Lease?",
        subtitle: "Calculate the true Total Cost of Ownership (TCO) for a car in Denmark.",
        print_btn: "Download / Print PDF",
        reset: "Reset",
        segments: {
            small: "Micro / Small",
            medium: "Medium / Family",
            premium: "Premium / Large SUV"
        },
        powertrain: {
            label: "Powertrain",
            ev: "Electric (EV)",
            hybrid: "Hybrid (PHEV)",
            ice: "Petrol / Diesel"
        },
        common: {
            basis: "Basic Assumptions",
            period: "Ownership Period",
            months: "months",
            driving: "Driving per year",
            unit_months: "mo.",
            unit_km: "km"
        },
        buy: {
            title: "Buying",
            price: "Car Price",
            downpayment: "Down Payment",
            interest: "Loan Interest (APR)",
            term: "Loan Term",
            dep_year1: "Depreciation 1st Year",
            dep_sub: "Depreciation Subsequent",
            expenses: "Running Costs (Buy)",
            insurance: "Insurance (monthly)",
            service: "Service/Tires (monthly)",
            tax: "Green Tax (half-yearly)"
        },
        lease: {
            title: "Leasing",
            monthly: "Monthly Fee",
            downpayment: "Down Payment",
            expenses: "Running Costs (Leasing)",
            insurance: "Insurance (monthly)",
            service: "Service/Tires (monthly)",
            tax: "Green Tax (half-yearly)"
        },
        results: {
            cheapest: "It is cheapest to",
            buy_verb: "BUY",
            lease_verb: "LEASE",
            save_text: "Over",
            save_amount: "you save approx.",
            total_cost: "total cost",
            monthly_tco: "Monthly Real Cost (TCO)",
            buy_label: "Buy",
            lease_label: "Lease",
            details: "Detailed Comparison",
            one_time: "One-time Costs",
            liquidity: "Liquidity (Cash Flow)",
            liquidity_desc: "*Liquidity is what actually leaves your bank account. For buying, a large part is savings (amortization).",
            liquidity_effect: "Liquidity effect per month",
            hidden: "The Hidden Numbers (Total Economy)",
            depreciation: "Depreciation (est.)",
            interest: "Interest Cost",
            lease_total: "Total Lease Fees",
            opportunity: "Opportunity Cost",
            tco_total: "TOTAL COST (TCO)",
            resale: "Resale Value",
            debt: "Remaining Debt",
            equity: "Equity at sale",
            equity_sub: "(Paid out to you)",
            chart_cost: "Cost Breakdown",
            chart_equity: "Equity Development",
            chart_equity_desc: "When buying, you own an asset. After",
            equity_value: "Car Value",
            equity_debt: "Bank Debt",
            equity_net: "Net Cash (Equity)",
            equity_note: "This is the amount you receive (or must pay) when selling, assuming depreciation holds.",
            breakeven_title: "Breakeven Analysis (Cumulative TCO)",
            breakeven_desc: "This chart shows the Total Cost accumulated over time. The dot marks the breakeven point.",
            chart_month: "Month",
            chart_cost_axis: "Cost (DKK)",
            chart_savings_buy: "Savings (Buy)",
            chart_savings_lease: "Savings (Lease)",
            breakeven_point: "Breakeven"
        },
        methodology: {
            title: "Methodology & Calculation Logic",
            intro: "This tool compares the Total Cost of Ownership (TCO) for both options. TCO represents the true economic cost, not just the monthly cash flow.",
            tco_def: "TCO = Depreciation + Financing Costs (Interest) + One-time Costs (Fees) + Running Costs (Tax, Insurance, Service) + Opportunity Cost.",
            buy_logic_title: "How Buying is Calculated",
            buy_logic_desc: "For buying, the largest cost is usually depreciation (value loss). We calculate the estimated resale value based on the depreciation percentages you set. We also calculate the loan interest paid over the period and the 'Opportunity Cost' (the return you lost by tying up cash in the down payment instead of investing it).",
            lease_logic_title: "How Leasing is Calculated",
            lease_logic_desc: "For leasing, the cost is the sum of the down payment and all monthly lease fees. We also include opportunity cost on the leasing down payment. Note that service/maintenance is often included in the lease price, which you can adjust in the settings.",
            breakeven_logic_title: "The Breakeven Point",
            breakeven_logic_desc: "The breakeven point on the graph shows when buying becomes cheaper than leasing. Buying often has high upfront costs (high depreciation in year 1), but becomes cheaper over time as depreciation slows down, whereas leasing costs remain constant."
        },
        tooltips: {
            apr: "Annual Percentage Rate. Typically 4-6% for secured loans.",
            dep_new: "Typically 20-30% for new cars.",
            dep_old: "Typically 10-15% per year.",
            lease_ins: "Often included or special price.",
            lease_service: "Set to 0 if included in lease agreement."
        },
        dynamic_tooltips: {
            ev_tax: "Electric vehicles currently have minimal Green Owner Tax in Denmark (approx. 390-420 DKK/half-year).",
            ice_tax: "Petrol/Diesel cars face increasing Green Taxes in 2025/2026 due to environmental reforms.",
            ev_dep: "EVs currently see higher depreciation volatility due to price cuts (Tesla etc.) and tech evolution.",
            ice_dep: "ICE cars have more stable but slowly declining residual values as the market shifts to electric."
        },
        chart_keys: {
            depreciation: "Depreciation",
            interest: "Interest",
            lease_fee: "Lease Fee",
            start: "Start cost",
            running: "Running/Misc"
        }
    },
    da: {
        title: "Køb eller Leasing?",
        subtitle: "Beregn de reelle omkostninger (TCO) ved at eje bil i Danmark.",
        print_btn: "Download / Print PDF",
        reset: "Nulstil",
        segments: {
            small: "Mikro / Lille",
            medium: "Mellem / Familie",
            premium: "Premium / Stor SUV"
        },
        powertrain: {
            label: "Drivmiddel",
            ev: "El (EV)",
            hybrid: "Hybrid (PHEV)",
            ice: "Benzin / Diesel"
        },
        common: {
            basis: "Basis Forudsætninger",
            period: "Ejerperiode",
            months: "måneder",
            driving: "Kørsel pr. år",
            unit_months: "md.",
            unit_km: "km"
        },
        buy: {
            title: "Ved Køb",
            price: "Bilens Pris",
            downpayment: "Udbetaling",
            interest: "Lånerente (ÅOP)",
            term: "Løbetid lån",
            dep_year1: "Værditab 1. år",
            dep_sub: "Værditab efterfølgende",
            expenses: "Løbende udgifter (Køb)",
            insurance: "Forsikring (md.)",
            service: "Service/Dæk (md.)",
            tax: "Grøn Ejerafgift (halvår)"
        },
        lease: {
            title: "Ved Leasing",
            monthly: "Månedlig Ydelse",
            downpayment: "Førstegangsydelse",
            expenses: "Løbende udgifter (Leasing)",
            insurance: "Forsikring (md.)",
            service: "Service/Dæk (md.)",
            tax: "Grøn Ejerafgift (halvår)"
        },
        results: {
            cheapest: "Det er billigst at",
            buy_verb: "KØBE",
            lease_verb: "LEASE",
            save_text: "Over",
            save_amount: "sparer du ca.",
            total_cost: "(totalomkostninger)",
            monthly_tco: "Månedlig Reel Pris (TCO)",
            buy_label: "Køb",
            lease_label: "Leasing",
            details: "Detaljeret Sammenligning",
            one_time: "Engangsudgifter",
            liquidity: "Likviditet (Hvad skal betales hver måned?)",
            liquidity_desc: "*Likviditet er det beløb der faktisk trækkes fra kontoen. Ved køb er en stor del af dette opsparing (afdrag).",
            liquidity_effect: "Likviditetseffekt pr. md.",
            hidden: "De Skjulte Tal (Totaløkonomi)",
            depreciation: "Værditab (estimeret)",
            interest: "Renteomkostninger",
            lease_total: "Leasingydelser i alt",
            opportunity: "Alternativomkostning (Investering)",
            tco_total: "TOTAL OMKOSTNING (TCO)",
            resale: "Restværdi bil",
            debt: "Restgæld lån",
            equity: "Friværdi ved salg",
            equity_sub: "(Tilbagebetales til dig)",
            chart_cost: "Omkostninger fordelt",
            chart_equity: "Friværdi udvikling",
            chart_equity_desc: "Ved køb ejer du et aktiv. Efter",
            equity_value: "Bilens Værdi",
            equity_debt: "Gæld til banken",
            equity_net: "Netto hånden (Friværdi)",
            equity_note: "Dette beløb får du udbetalt (eller skal betale) når du sælger bilen, forudsat at afskrivningen holder.",
            breakeven_title: "Breakeven Analyse (Akkumuleret TCO)",
            breakeven_desc: "Grafen viser de samlede omkostninger over tid. Prikken markerer hvor det skifter (breakeven).",
            chart_month: "Måned",
            chart_cost_axis: "Omk. (kr)",
            chart_savings_buy: "Besparelse (Køb)",
            chart_savings_lease: "Besparelse (Leasing)",
            breakeven_point: "Skæringspunkt"
        },
        methodology: {
            title: "Metode & Beregningsgrundlag",
            intro: "Dette værktøj sammenligner de samlede ejeromkostninger (TCO) for begge scenarier. TCO repræsenterer den reelle økonomiske omkostning, ikke kun det der trækkes på kontoen hver måned.",
            tco_def: "TCO = Værditab + Renteomkostninger + Engangsomkostninger + Driftsomkostninger (Afgift, Forsikring, Service) + Alternativomkostning.",
            buy_logic_title: "Sådan beregnes Køb",
            buy_logic_desc: "Ved køb er den største post ofte værditabet. Vi estimerer salgsprisen baseret på de afskrivningsprocenter, du angiver. Vi medregner også renter på lånet samt 'Alternativomkostningen' (det afkast, du går glip af ved at binde penge i udbetalingen i stedet for at investere dem).",
            lease_logic_title: "Sådan beregnes Leasing",
            lease_logic_desc: "Ved leasing er omkostningen summen af udbetalingen og alle månedlige ydelser. Vi medregner også alternativomkostning på udbetalingen. Bemærk at service ofte er inkluderet i leasingprisen (kan justeres i indstillingerne).",
            breakeven_logic_title: "Breakeven Punktet",
            breakeven_logic_desc: "Grafen viser, hvornår det bliver billigere at have købt bilen frem for at lease. Køb har ofte høje startomkostninger (stort værditab år 1), men bliver billigere over tid, da afskrivningen flader ud, mens leasingydelsen er konstant."
        },
        tooltips: {
            apr: "Årlige Omkostninger i Procent. Typisk 4-6% for sikrede lån.",
            dep_new: "Typisk 20-30% for nye biler.",
            dep_old: "Typisk 10-15% pr. år.",
            lease_ins: "Ofte inkluderet eller speciel pris.",
            lease_service: "Sæt til 0 hvis inkluderet i leasingaftalen."
        },
        dynamic_tooltips: {
            ev_tax: "Elbiler har pt. minimal grøn ejerafgift i Danmark (ca. 390-420 kr. halvårligt).",
            ice_tax: "Benzin/Diesel biler stiger i grøn ejerafgift i 2025/2026 grundet miljøreformer.",
            ev_dep: "Elbiler oplever større usikkerhed i værditab grundet priskrige (Tesla mv.) og teknologisk udvikling.",
            ice_dep: "Traditionelle biler har mere stabilt men langsomt faldende restværdier, da markedet skifter til el."
        },
        chart_keys: {
            depreciation: "Værditab",
            interest: "Renter",
            lease_fee: "Ydelse",
            start: "Start",
            running: "Drift"
        }
    },
    tr: {
        title: "Satın Almak mı, Kiralamak mı?",
        subtitle: "Danimarka'da araç sahibi olmanın gerçek maliyetini (TCO) hesaplayın.",
        print_btn: "PDF İndir / Yazdır",
        reset: "Sıfırla",
        segments: {
            small: "Mikro / Küçük",
            medium: "Orta / Aile",
            premium: "Premium / Büyük SUV"
        },
        powertrain: {
            label: "Motor Tipi",
            ev: "Elektrik (EV)",
            hybrid: "Hibrit (PHEV)",
            ice: "Benzin / Dizel"
        },
        common: {
            basis: "Temel Varsayımlar",
            period: "Sahiplik Süresi",
            months: "ay",
            driving: "Yıllık sürüş",
            unit_months: "ay",
            unit_km: "km"
        },
        buy: {
            title: "Satın Alma",
            price: "Araç Fiyatı",
            downpayment: "Peşinat",
            interest: "Kredi Faizi (Yıllık)",
            term: "Kredi Vadesi",
            dep_year1: "1. Yıl Değer Kaybı",
            dep_sub: "Sonraki Değer Kaybı",
            expenses: "İşletme Giderleri (Satın Alma)",
            insurance: "Sigorta (aylık)",
            service: "Servis/Lastik (aylık)",
            tax: "Yeşil Vergi (6 aylık)"
        },
        lease: {
            title: "Kiralama (Leasing)",
            monthly: "Aylık Ücret",
            downpayment: "İlk Ödeme",
            expenses: "İşletme Giderleri (Kiralama)",
            insurance: "Sigorta (aylık)",
            service: "Servis/Lastik (aylık)",
            tax: "Yeşil Vergi (6 aylık)"
        },
        results: {
            cheapest: "En ucuz seçenek:",
            buy_verb: "SATIN ALMAK",
            lease_verb: "KİRALAMAK",
            save_text: "Süre boyunca",
            save_amount: "yaklaşık kazancınız:",
            total_cost: "toplam maliyet",
            monthly_tco: "Aylık Gerçek Maliyet (TCO)",
            buy_label: "Satın Al",
            lease_label: "Kirala",
            details: "Detaylı Karşılaştırma",
            one_time: "Tek Seferlik Giderler",
            liquidity: "Nakit Akışı (Her ay ödenen)",
            liquidity_desc: "*Nakit akışı banka hesabınızdan çıkan tutardır. Satın almada bunun büyük kısmı tasarruftur (kredi geri ödemesi).",
            liquidity_effect: "Aylık nakit etkisi",
            hidden: "Gizli Rakamlar (Toplam Ekonomi)",
            depreciation: "Değer Kaybı (tahmini)",
            interest: "Faiz Maliyeti",
            lease_total: "Toplam Kira Ödemeleri",
            opportunity: "Fırsat Maliyeti",
            tco_total: "TOPLAM MALİYET (TCO)",
            resale: "İkinci El Değeri",
            debt: "Kalan Borç",
            equity: "Satışta Özkaynak",
            equity_sub: "(Size geri ödenen)",
            chart_cost: "Maliyet Dağılımı",
            chart_equity: "Özkaynak Gelişimi",
            chart_equity_desc: "Satın aldığınızda bir varlığa sahip olursunuz. Şu süre sonunda:",
            equity_value: "Araç Değeri",
            equity_debt: "Banka Borcu",
            equity_net: "Net Nakit (Özkaynak)",
            equity_note: "Değer kaybı tahmini tutarsa, aracı sattığınızda elinize geçecek (veya ödeyeceğiniz) tutar budur.",
            breakeven_title: "Başabaş Noktası Analizi (TCO)",
            breakeven_desc: "Bu grafik, zaman içinde biriken Toplam Maliyeti gösterir. Nokta başabaş noktasını işaretler.",
            chart_month: "Ay",
            chart_cost_axis: "Maliyet",
            chart_savings_buy: "Tasarruf (Satın Alma)",
            chart_savings_lease: "Tasarruf (Kiralama)",
            breakeven_point: "Başabaş"
        },
        methodology: {
            title: "Metodoloji ve Hesaplama Mantığı",
            intro: "Bu araç, her iki senaryo için Toplam Sahip Olma Maliyetini (TCO) karşılaştırır. TCO, sadece aylık ödemeleri değil, gerçek ekonomik maliyeti temsil eder.",
            tco_def: "TCO = Değer Kaybı + Finansman Maliyetleri (Faiz) + Tek Seferlik Ücretler + İşletme Giderleri (Vergi, Sigorta, Servis) + Fırsat Maliyeti.",
            buy_logic_title: "Satın Alma Nasıl Hesaplanır?",
            buy_logic_desc: "Satın almada en büyük kalem genellikle değer kaybıdır. Belirlediğiniz oranlara göre tahmini satış fiyatını hesaplıyoruz. Ayrıca kredi faizini ve peşinattaki parayı yatırıma yönlendirmediğiniz için oluşan 'Fırsat Maliyetini' de ekliyoruz.",
            lease_logic_title: "Kiralama Nasıl Hesaplanır?",
            lease_logic_desc: "Kiralamada maliyet, peşinat ve tüm aylık kiraların toplamıdır. Peşinat için fırsat maliyeti buraya da eklenir. Servis genellikle kira bedeline dahildir, bunu ayarlardan değiştirebilirsiniz.",
            breakeven_logic_title: "Başabaş Noktası",
            breakeven_logic_desc: "Grafik, satın almanın kiralamadan ne zaman daha ucuz hale geldiğini gösterir. Satın almanın başlangıç maliyeti yüksektir (1. yıl değer kaybı), ancak zamanla değer kaybı yavaşladığı için uzun vadede sabit kira ödemelerinden daha avantajlı hale gelebilir."
        },
        tooltips: {
            apr: "Yıllık Maliyet Oranı. Teminatlı krediler için tipik %4-6.",
            dep_new: "Yeni araçlar için tipik %20-30.",
            dep_old: "Yıllık tipik %10-15.",
            lease_ins: "Genellikle dahil veya özel fiyat.",
            lease_service: "Kiralama sözleşmesine dahilse 0 yapın."
        },
        dynamic_tooltips: {
            ev_tax: "Elektrikli araçların Danimarka'daki vergisi şu an çok düşüktür.",
            ice_tax: "Benzinli araç vergileri 2025'te artacaktır.",
            ev_dep: "Elektrikli araçlar fiyat dalgalanmaları nedeniyle daha riskli bir değer kaybına sahiptir.",
            ice_dep: "Geleneksel araçlar daha öngörülebilir bir değer kaybına sahiptir."
        },
        chart_keys: {
            depreciation: "Değer Kaybı",
            interest: "Faiz",
            lease_fee: "Kira Ücreti",
            start: "Başlangıç",
            running: "İşletme"
        }
    },
    es: {
        title: "¿Comprar o Leasing?",
        subtitle: "Calcula el Costo Total de Propiedad (TCO) real de un coche en Dinamarca.",
        print_btn: "Descargar / Imprimir PDF",
        reset: "Restablecer",
        segments: {
            small: "Micro / Pequeño",
            medium: "Medio / Familiar",
            premium: "Premium / SUV Grande"
        },
        powertrain: {
            label: "Motorización",
            ev: "Eléctrico (EV)",
            hybrid: "Híbrido (PHEV)",
            ice: "Gasolina / Diesel"
        },
        common: {
            basis: "Supuestos Básicos",
            period: "Período de Propiedad",
            months: "meses",
            driving: "Conducción por año",
            unit_months: "meses",
            unit_km: "km"
        },
        buy: {
            title: "Compra",
            price: "Precio del Coche",
            downpayment: "Pago Inicial",
            interest: "Interés del Préstamo (TAE)",
            term: "Plazo del Préstamo",
            dep_year1: "Depreciación 1er Año",
            dep_sub: "Depreciación Subsiguiente",
            expenses: "Gastos Corrientes (Compra)",
            insurance: "Seguro (mensual)",
            service: "Servicio/Neumáticos (mes)",
            tax: "Impuesto Verde (semestral)"
        },
        lease: {
            title: "Leasing",
            monthly: "Cuota Mensual",
            downpayment: "Pago Inicial",
            expenses: "Gastos Corrientes (Leasing)",
            insurance: "Seguro (mensual)",
            service: "Servicio/Neumáticos (mes)",
            tax: "Impuesto Verde (semestral)"
        },
        results: {
            cheapest: "Es más barato",
            buy_verb: "COMPRAR",
            lease_verb: "HACER LEASING",
            save_text: "En",
            save_amount: "ahorras aprox.",
            total_cost: "costo total",
            monthly_tco: "Costo Real Mensual (TCO)",
            buy_label: "Compra",
            lease_label: "Leasing",
            details: "Comparación Detallada",
            one_time: "Costos Únicos",
            liquidity: "Liquidez (Flujo de Caja)",
            liquidity_desc: "*La liquidez es lo que realmente sale de tu cuenta. Al comprar, gran parte es ahorro (amortización).",
            liquidity_effect: "Efecto de liquidez mensual",
            hidden: "Los Números Ocultos (Economía Total)",
            depreciation: "Depreciación (est.)",
            interest: "Costo de Intereses",
            lease_total: "Total Cuotas Leasing",
            opportunity: "Costo de Oportunidad",
            tco_total: "COSTO TOTAL (TCO)",
            resale: "Valor de Reventa",
            debt: "Deuda Restante",
            equity: "Patrimonio al Vender",
            equity_sub: "(Pagado a ti)",
            chart_cost: "Desglose de Costos",
            chart_equity: "Evolución del Patrimonio",
            chart_equity_desc: "Al comprar, posees un activo. Después de",
            equity_value: "Valor del Coche",
            equity_debt: "Deuda Bancaria",
            equity_net: "Efectivo Neto (Patrimonio)",
            equity_note: "Esta es la cantidad que recibes (o debes pagar) al vender, asumiendo que la depreciación es correcta.",
            breakeven_title: "Análisis del Punto de Equilibrio (TCO)",
            breakeven_desc: "Este gráfico muestra el Costo Total acumulado a lo largo del tiempo. El punto marca el equilibrio.",
            chart_month: "Mes",
            chart_cost_axis: "Costo",
            chart_savings_buy: "Ahorro (Compra)",
            chart_savings_lease: "Ahorro (Leasing)",
            breakeven_point: "Equilibrio"
        },
        methodology: {
            title: "Metodología y Lógica de Cálculo",
            intro: "Esta herramienta compara el Costo Total de Propiedad (TCO) para ambas opciones. El TCO representa el costo económico real, no solo el flujo de caja mensual.",
            tco_def: "TCO = Depreciación + Costos de Financiamiento (Intereses) + Costos Únicos + Gastos Operativos (Impuestos, Seguro, Servicio) + Costo de Oportunidad.",
            buy_logic_title: "Cómo se calcula la Compra",
            buy_logic_desc: "Al comprar, el mayor costo suele ser la depreciación (pérdida de valor). Calculamos el valor de reventa estimado basándonos en los porcentajes que ingresas. También incluimos los intereses del préstamo y el 'Costo de Oportunidad' (el rendimiento que pierdes al inmovilizar dinero en el pago inicial en lugar de invertirlo).",
            lease_logic_title: "Cómo se calcula el Leasing",
            lease_logic_desc: "En el leasing, el costo es la suma del pago inicial y todas las cuotas mensuales. También incluimos el costo de oportunidad del pago inicial. Ten en cuenta que el servicio a menudo está incluido en el precio del leasing (puedes ajustarlo en la configuración).",
            breakeven_logic_title: "El Punto de Equilibrio",
            breakeven_logic_desc: "El gráfico muestra cuándo comprar se vuelve más barato que hacer leasing. Comprar suele tener costos iniciales altos (gran depreciación el primer año), pero se vuelve más barato con el tiempo a medida que la depreciación se estabiliza, mientras que el leasing es constante."
        },
        tooltips: {
            apr: "Tasa Anual Equivalente. Típicamente 4-6% para préstamos garantizados.",
            dep_new: "Típicamente 20-30% para coches nuevos.",
            dep_old: "Típicamente 10-15% por año.",
            lease_ins: "A menudo incluido o precio especial.",
            lease_service: "Pon 0 si está incluido en el contrato."
        },
        dynamic_tooltips: {
            ev_tax: "Los vehículos eléctricos tienen impuestos mínimos en Dinamarca.",
            ice_tax: "Los impuestos a la gasolina aumentarán en 2025.",
            ev_dep: "Los EV tienen mayor volatilidad de precios.",
            ice_dep: "Los coches tradicionales tienen una depreciación más estable."
        },
        chart_keys: {
            depreciation: "Depreciación",
            interest: "Interés",
            lease_fee: "Cuota Leasing",
            start: "Inicio",
            running: "Operación"
        }
    }
};

// --- Constants & Defaults ---

type TranslatedContent = typeof TRANSLATIONS.en;

const SEGMENTS: Record<SegmentKey, SegmentData> = {
    small: {
        labelKey: "small",
        baseBuyPrice: 160000,
        baseLeaseMonthly: 2895,
        baseLeaseDownpayment: 4995,
        insurance: 450,
    },
    medium: {
        labelKey: "medium",
        baseBuyPrice: 320000,
        baseLeaseMonthly: 4695,
        baseLeaseDownpayment: 14995,
        insurance: 600,
    },
    premium: {
        labelKey: "premium",
        baseBuyPrice: 550000,
        baseLeaseMonthly: 7995,
        baseLeaseDownpayment: 29995,
        insurance: 850,
    }
};

// Modifiers for Powertrain (Danish Market 2025)
const POWERTRAIN_MODS: Record<PowertrainKey, PowertrainData> = {
    ev: {
        labelKey: 'ev',
        tax: 390, // Half-yearly green tax (min for EV)
        depreciationFirst: 25, // Higher risk currently
        depreciationSub: 15,
        priceMod: 1.1, // EVs slightly more expensive to buy
        leaseMod: 1.0,
    },
    hybrid: {
        labelKey: 'hybrid',
        tax: 600, // Mid range
        depreciationFirst: 20,
        depreciationSub: 14,
        priceMod: 1.05,
        leaseMod: 0.95, // Often good lease deals on PHEV
    },
    ice: {
        labelKey: 'ice',
        tax: 1280, // High green tax
        depreciationFirst: 18, // More stable initial drop
        depreciationSub: 14,
        priceMod: 0.9, // Cheaper purchase price usually
        leaseMod: 1.0,
    }
};

const DEFAULTS = {
    loanInterest: 5.0,
    loanTerm: 84,
    ownershipMonths: 36,
    kmPerYear: 20000,
    maintenanceMonthlyBuy: 500,
    maintenanceMonthlyLease: 0,
    investmentReturn: 4.0,
};

// --- Components ---

interface CardProps {
    children: React.ReactNode;
    className?: string;
}

const Card: React.FC<CardProps> = ({ children, className = "" }) => (
    <div className={`bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden ${className}`}>
        {children}
    </div>
);

interface TooltipProps {
    text: string;
}

const Tooltip: React.FC<TooltipProps> = ({ text }) => (
    <div className="group relative inline-block ml-1 print:hidden">
        <Info className="w-4 h-4 text-slate-400 cursor-help" />
        <div className="invisible group-hover:visible absolute z-50 w-64 p-2 mt-2 -ml-32 text-xs text-white bg-slate-800 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none bottom-full mb-1 left-1/2">
            {text}
            <div className="absolute top-full left-1/2 -ml-1 border-4 border-transparent border-t-slate-800"></div>
        </div>
    </div>
);

interface InputGroupProps {
    label: string;
    value: number | string;
    onChange: (value: string) => void;
    unit?: string;
    tooltip?: string;
    type?: string;
    step?: string;
    min?: string;
    max?: string;
}

const InputGroup: React.FC<InputGroupProps> = ({ label, value, onChange, unit, tooltip, type = "number", step = "1", min = "0", max }) => (
    <div className="mb-4 break-inside-avoid">
        <label className="block text-sm font-medium text-slate-700 mb-1 flex items-center">
            {label}
            {tooltip && <Tooltip text={tooltip} />}
        </label>
        <div className="relative rounded-md shadow-sm">
            <input
                type={type}
                className="focus:ring-blue-500 focus:border-blue-500 block w-full pl-3 pr-12 sm:text-sm border-slate-300 rounded-md py-2 print:border-slate-200 print:bg-slate-50 print:text-xs print:py-1"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                step={step}
                min={min}
                max={max}
            />
            {unit && (
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                    <span className="text-slate-500 sm:text-sm print:text-xs">{unit}</span>
                </div>
            )}
        </div>
    </div>
);

interface ResultRowProps {
    label: string;
    buyValue: number | string | null;
    leaseValue: number | string | null;
    isHeader?: boolean;
    highlight?: boolean;
    negative?: boolean;
}

const ResultRow: React.FC<ResultRowProps> = ({ label, buyValue, leaseValue, isHeader = false, highlight = false, negative = false }) => (
    <div className={`flex justify-between items-center py-2 ${isHeader ? 'border-b-2 border-slate-200 font-bold mb-2 print:border-slate-800' : 'border-b border-slate-50 last:border-0 print:border-slate-200 print:py-1'}`}>
        <span className={`flex-1 ${isHeader ? 'text-slate-900' : 'text-slate-600'} print:text-xs`}>{label}</span>
        <span className={`w-32 text-right ${isHeader ? 'text-blue-900' : 'text-slate-800'} ${highlight && typeof buyValue === 'number' && typeof leaseValue === 'number' && buyValue < leaseValue ? 'text-green-600 font-bold' : ''} print:text-xs`}>
            {buyValue !== null ? `${typeof buyValue === 'number' ? Math.round(buyValue).toLocaleString('da-DK') : buyValue} kr.` : '-'}
        </span>
        <span className={`w-32 text-right ${isHeader ? 'text-emerald-900' : 'text-slate-800'} ${highlight && typeof buyValue === 'number' && typeof leaseValue === 'number' && leaseValue < buyValue ? 'text-green-600 font-bold' : ''} print:text-xs`}>
            {leaseValue !== null ? `${typeof leaseValue === 'number' ? Math.round(leaseValue).toLocaleString('da-DK') : leaseValue} kr.` : '-'}
        </span>
    </div>
);

// --- Helpers ---
const getDefaults = (segKey: SegmentKey, powerKey: PowertrainKey) => {
    const s = SEGMENTS[segKey];
    const p = POWERTRAIN_MODS[powerKey];
    return {
        buyPrice: s.baseBuyPrice * p.priceMod,
        leaseMonthly: s.baseLeaseMonthly * p.leaseMod,
        leaseDownpayment: s.baseLeaseDownpayment,
        insurance: s.insurance, // used for both buy/lease default
        greenTax: p.tax,
        depreciationFirstYear: p.depreciationFirst,
        depreciationSubsequent: p.depreciationSub,
        // Global defaults
        ownershipMonths: DEFAULTS.ownershipMonths,
        kmPerYear: DEFAULTS.kmPerYear,
        loanInterest: DEFAULTS.loanInterest,
        loanTerm: DEFAULTS.loanTerm,
        buyMaintenance: DEFAULTS.maintenanceMonthlyBuy,
        leaseMaintenance: DEFAULTS.maintenanceMonthlyLease,
        buyDownpaymentPercent: 20
    };
}

// --- Main Application ---

export default function CarCalculator() {
    const [activeSegment, setActiveSegment] = useState<SegmentKey>('medium');
    const [activePowertrain, setActivePowertrain] = useState<PowertrainKey>('ev');
    const [language, setLanguage] = useState<Language>('en');
    const t: TranslatedContent = TRANSLATIONS[language];
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    // -- State for Inputs --
    // Common
    const [ownershipMonths, setOwnershipMonths] = useState<number | string>(DEFAULTS.ownershipMonths);
    const [kmPerYear, setKmPerYear] = useState<number | string>(DEFAULTS.kmPerYear);

    // Buy Specific
    const [buyPrice, setBuyPrice] = useState<number | string>(350000);
    const [buyDownpaymentPercent, setBuyDownpaymentPercent] = useState<number | string>(20);
    const [loanInterest, setLoanInterest] = useState<number | string>(DEFAULTS.loanInterest);
    const [loanTerm, setLoanTerm] = useState<number | string>(DEFAULTS.loanTerm);
    const [buyInsurance, setBuyInsurance] = useState<number | string>(600);
    const [buyMaintenance, setBuyMaintenance] = useState<number | string>(DEFAULTS.maintenanceMonthlyBuy);
    const [greenTax, setGreenTax] = useState<number | string>(390);
    const [depreciationFirstYear, setDepreciationFirstYear] = useState<number | string>(POWERTRAIN_MODS.ev.depreciationFirst);
    const [depreciationSubsequent, setDepreciationSubsequent] = useState<number | string>(POWERTRAIN_MODS.ev.depreciationSub);

    // Lease Specific
    const [leaseMonthly, setLeaseMonthly] = useState<number | string>(4695);
    const [leaseDownpayment, setLeaseDownpayment] = useState<number | string>(14995);
    const [leaseInsurance, setLeaseInsurance] = useState<number | string>(600);
    const [leaseMaintenance, setLeaseMaintenance] = useState<number | string>(DEFAULTS.maintenanceMonthlyLease);

    // Opportunity Cost
    const [investmentReturn, setInvestmentReturn] = useState<number | string>(DEFAULTS.investmentReturn);

    // -- Load Segment/Powertrain Data --
    const loadDefaults = (segKey: SegmentKey, powerKey: PowertrainKey) => {
        const d = getDefaults(segKey, powerKey);

        setActiveSegment(segKey);
        setActivePowertrain(powerKey);

        setBuyPrice(d.buyPrice);
        setLeaseMonthly(d.leaseMonthly);
        setLeaseDownpayment(d.leaseDownpayment);
        setBuyInsurance(d.insurance);
        setLeaseInsurance(d.insurance);
        setGreenTax(d.greenTax);
        setDepreciationFirstYear(d.depreciationFirstYear);
        setDepreciationSubsequent(d.depreciationSubsequent);
        setOwnershipMonths(d.ownershipMonths);
        setKmPerYear(d.kmPerYear);
        setLoanInterest(d.loanInterest);
        setLoanTerm(d.loanTerm);
        setBuyMaintenance(d.buyMaintenance);
        setLeaseMaintenance(d.leaseMaintenance);
        setBuyDownpaymentPercent(d.buyDownpaymentPercent);
    };

    // Check Dirty State
    const currentDefaults = useMemo(() => getDefaults(activeSegment, activePowertrain), [activeSegment, activePowertrain]);

    const isCommonDirty = useMemo(() => {
        return Number(ownershipMonths) !== currentDefaults.ownershipMonths ||
            Number(kmPerYear) !== currentDefaults.kmPerYear;
    }, [ownershipMonths, kmPerYear, currentDefaults]);

    const isBuyDirty = useMemo(() => {
        return Number(buyPrice) !== currentDefaults.buyPrice ||
            Number(buyDownpaymentPercent) !== currentDefaults.buyDownpaymentPercent ||
            Number(loanInterest) !== currentDefaults.loanInterest ||
            Number(loanTerm) !== currentDefaults.loanTerm ||
            Number(depreciationFirstYear) !== currentDefaults.depreciationFirstYear ||
            Number(depreciationSubsequent) !== currentDefaults.depreciationSubsequent ||
            Number(buyInsurance) !== currentDefaults.insurance ||
            Number(buyMaintenance) !== currentDefaults.buyMaintenance ||
            Number(greenTax) !== currentDefaults.greenTax;
    }, [buyPrice, buyDownpaymentPercent, loanInterest, loanTerm, depreciationFirstYear, depreciationSubsequent, buyInsurance, buyMaintenance, greenTax, currentDefaults]);

    const isLeaseDirty = useMemo(() => {
        return Number(leaseMonthly) !== currentDefaults.leaseMonthly ||
            Number(leaseDownpayment) !== currentDefaults.leaseDownpayment ||
            Number(leaseInsurance) !== currentDefaults.insurance;
    }, [leaseMonthly, leaseDownpayment, leaseInsurance, currentDefaults]);

    // Reset Functions
    const resetCommon = () => {
        setOwnershipMonths(currentDefaults.ownershipMonths);
        setKmPerYear(currentDefaults.kmPerYear);
    };

    const resetBuy = () => {
        setBuyPrice(currentDefaults.buyPrice);
        setBuyDownpaymentPercent(currentDefaults.buyDownpaymentPercent);
        setLoanInterest(currentDefaults.loanInterest);
        setLoanTerm(currentDefaults.loanTerm);
        setDepreciationFirstYear(currentDefaults.depreciationFirstYear);
        setDepreciationSubsequent(currentDefaults.depreciationSubsequent);
        setBuyInsurance(currentDefaults.insurance);
        setBuyMaintenance(currentDefaults.buyMaintenance);
        setGreenTax(currentDefaults.greenTax);
    };

    const resetLease = () => {
        setLeaseMonthly(currentDefaults.leaseMonthly);
        setLeaseDownpayment(currentDefaults.leaseDownpayment);
        setLeaseInsurance(currentDefaults.insurance);
    };

    // Initial load
    useEffect(() => {
        loadDefaults('medium', 'ev');
    }, []);

    // -- Calculations --

    const results = useMemo(() => {
        const months = parseFloat(String(ownershipMonths));
        const years = months / 12;

        const bPrice = parseFloat(String(buyPrice));
        const bDownPerc = parseFloat(String(buyDownpaymentPercent));
        const lInterest = parseFloat(String(loanInterest));
        const lTerm = parseFloat(String(loanTerm));
        const invReturn = parseFloat(String(investmentReturn));
        const depYr1 = parseFloat(String(depreciationFirstYear));
        const depSub = parseFloat(String(depreciationSubsequent));
        const bIns = parseFloat(String(buyInsurance));
        const bMaint = parseFloat(String(buyMaintenance));
        const gTax = parseFloat(String(greenTax));
        const lMonthly = parseFloat(String(leaseMonthly));
        const lDown = parseFloat(String(leaseDownpayment));
        const lIns = parseFloat(String(leaseInsurance));
        const lMaint = parseFloat(String(leaseMaintenance));


        // 1. BUY SCENARIO
        const loanPrincipal = bPrice * (1 - bDownPerc / 100);
        const downPaymentBuy = bPrice * (bDownPerc / 100);
        const monthlyRate = (lInterest / 100) / 12;
        const loanPayment = loanPrincipal * (monthlyRate * Math.pow(1 + monthlyRate, lTerm)) / (Math.pow(1 + monthlyRate, lTerm) - 1);

        let remainingDebt = loanPrincipal;
        let totalInterestPaid = 0;

        for (let i = 0; i < months; i++) {
            const interest = remainingDebt * monthlyRate;
            const principal = loanPayment - interest;
            totalInterestPaid += interest;
            remainingDebt -= principal;
            if (remainingDebt < 0) remainingDebt = 0;
        }

        let currentCarValue = bPrice;
        for (let y = 1; y <= Math.ceil(years); y++) {
            const rate = y === 1 ? depYr1 : depSub;
            const fraction = Math.min(1, years - (y - 1));
            if (fraction === 1) {
                currentCarValue = currentCarValue * (1 - rate / 100);
            } else {
                const partialRate = (rate / 100) * fraction;
                currentCarValue = currentCarValue * (1 - partialRate);
            }
        }
        const totalDepreciation = bPrice - currentCarValue;

        const futureValueDownPayment = downPaymentBuy * Math.pow(1 + invReturn / 100, years);
        const opportunityCostBuy = futureValueDownPayment - downPaymentBuy;

        const totalGreenTax = (gTax * 2) * years;
        const totalInsuranceBuy = bIns * months;
        const totalMaintenanceBuy = bMaint * months;

        const setupFeeLoan = 4000;
        const tcoBuy = totalDepreciation + totalInterestPaid + totalGreenTax + totalInsuranceBuy + totalMaintenanceBuy + opportunityCostBuy + setupFeeLoan;
        const monthlyCostBuy = tcoBuy / months;


        // 2. LEASE SCENARIO
        const totalLeasePayments = lMonthly * months;
        const totalInsuranceLease = lIns * months;
        const totalMaintenanceLease = lMaint * months;
        const totalGreenTaxLease = (gTax * 2) * years;

        const futureValueDownPaymentLease = lDown * Math.pow(1 + invReturn / 100, years);
        const opportunityCostLease = futureValueDownPaymentLease - lDown;

        const tcoLease = lDown + totalLeasePayments + totalInsuranceLease + totalMaintenanceLease + totalGreenTaxLease + opportunityCostLease;
        const monthlyCostLease = tcoLease / months;

        const cashFlowBuyMonthly = loanPayment + bIns + (gTax * 2 / 12) + bMaint;
        const cashFlowLeaseMonthly = lMonthly + lIns + (gTax * 2 / 12) + lMaint;

        return {
            buy: {
                tco: tcoBuy,
                monthlyTco: monthlyCostBuy,
                cashFlowMonthly: cashFlowBuyMonthly,
                downPayment: downPaymentBuy,
                depreciation: totalDepreciation,
                interest: totalInterestPaid,
                resaleValue: currentCarValue,
                remainingDebt: remainingDebt,
                equity: currentCarValue - remainingDebt
            },
            lease: {
                tco: tcoLease,
                monthlyTco: monthlyCostLease,
                cashFlowMonthly: cashFlowLeaseMonthly,
                downPayment: lDown
            }
        };
    }, [
        buyPrice, buyDownpaymentPercent, loanInterest, loanTerm, buyInsurance, buyMaintenance, greenTax,
        depreciationFirstYear, depreciationSubsequent, leaseMonthly, leaseDownpayment, leaseInsurance,
        leaseMaintenance, investmentReturn, ownershipMonths
    ]);

    // -- Breakeven Analysis --
    const breakevenData = useMemo(() => {
        const data = [];
        const maxMonths = 84;

        const months = parseFloat(String(ownershipMonths));
        const bPrice = parseFloat(String(buyPrice));
        const bDownPerc = parseFloat(String(buyDownpaymentPercent));
        const lInterest = parseFloat(String(loanInterest));
        const lTerm = parseFloat(String(loanTerm));
        const invReturn = parseFloat(String(investmentReturn));
        const depYr1 = parseFloat(String(depreciationFirstYear));
        const depSub = parseFloat(String(depreciationSubsequent));
        const bIns = parseFloat(String(buyInsurance));
        const bMaint = parseFloat(String(buyMaintenance));
        const gTax = parseFloat(String(greenTax));
        const lMonthly = parseFloat(String(leaseMonthly));
        const lDown = parseFloat(String(leaseDownpayment));
        const lIns = parseFloat(String(leaseInsurance));
        const lMaint = parseFloat(String(leaseMaintenance));

        const monthlyRate = (lInterest / 100) / 12;
        const loanPrincipal = bPrice * (1 - bDownPerc / 100);
        const loanPayment = loanPrincipal * (monthlyRate * Math.pow(1 + monthlyRate, lTerm)) / (Math.pow(1 + monthlyRate, lTerm) - 1);
        const setupFeeLoan = 4000;

        let remainingDebt = loanPrincipal;
        let cumInterest = 0;
        let breakevenPoint: number | null = null;
        let prevDiff = 0;

        for (let m = 1; m <= maxMonths; m++) {
            const yearFraction = m / 12;

            // BUY CUMULATIVE
            let valStartOfYear = bPrice;
            for (let k = 1; k < Math.ceil(yearFraction); k++) {
                const r = k === 1 ? depYr1 : depSub;
                valStartOfYear = valStartOfYear * (1 - r / 100);
            }
            const currentYearRate = Math.ceil(yearFraction) === 1 ? depYr1 : depSub;
            const valEndOfYear = valStartOfYear * (1 - currentYearRate / 100);
            const monthsIntoYear = m % 12 === 0 ? 12 : m % 12;
            const valCurrentMonth = valStartOfYear - (valStartOfYear - valEndOfYear) * (monthsIntoYear / 12);
            const cumDepreciation = bPrice - valCurrentMonth;

            if (remainingDebt > 0) {
                const interest = remainingDebt * monthlyRate;
                cumInterest += interest;
                const principal = loanPayment - interest;
                remainingDebt -= principal;
            }

            const downPaymentBuy = bPrice * (bDownPerc / 100);
            const cumOppCostBuy = (downPaymentBuy * Math.pow(1 + invReturn / 100, yearFraction)) - downPaymentBuy;
            const cumRunningBuy = (bIns + bMaint + (gTax * 2 / 12)) * m;
            const tcoBuyAtMonth = cumDepreciation + cumInterest + cumRunningBuy + cumOppCostBuy + setupFeeLoan;

            // LEASE CUMULATIVE
            const cumLeasePayments = lMonthly * m;
            const cumRunningLease = (lIns + lMaint + (gTax * 2 / 12)) * m;
            const cumOppCostLease = (lDown * Math.pow(1 + invReturn / 100, yearFraction)) - lDown;
            const tcoLeaseAtMonth = lDown + cumLeasePayments + cumRunningLease + cumOppCostLease;

            // Detect Breakeven (crossing point) after month 12
            const diff = tcoBuyAtMonth - tcoLeaseAtMonth;
            if (m > 12 && !breakevenPoint) {
                // Check if sign flipped compared to previous month
                if ((prevDiff > 0 && diff <= 0) || (prevDiff < 0 && diff >= 0)) {
                    breakevenPoint = m;
                }
            }
            prevDiff = diff;

            const savingsVal = tcoLeaseAtMonth - tcoBuyAtMonth;

            data.push({
                name: m,
                [t.results.buy_label]: Math.round(tcoBuyAtMonth),
                [t.results.lease_label]: Math.round(tcoLeaseAtMonth),
                [t.results.chart_savings_buy]: Math.round(savingsVal),
                [t.results.chart_savings_lease]: Math.round(-savingsVal),
                isBreakeven: m === breakevenPoint
            });
        }
        return { data, breakevenPoint };
    }, [buyPrice, buyDownpaymentPercent, loanInterest, loanTerm, buyInsurance, buyMaintenance, greenTax,
        depreciationFirstYear, depreciationSubsequent, leaseMonthly, leaseDownpayment, leaseInsurance,
        leaseMaintenance, investmentReturn, t, ownershipMonths]);

    const savings = Math.abs(results.buy.tco - results.lease.tco);
    const winner = results.buy.tco < results.lease.tco ? 'buy' : 'lease';

    // -- Print Handler --
    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-12 print:bg-white print:pb-0">

            {/* Styles for print hiding */}
            <style>{`
        @media print {
          @page { margin: 20px; size: auto; }
          body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          .no-print { display: none !important; }
          .print-break-avoid { break-inside: avoid; }
        }
      `}</style>

            {/* Header */}
            <header className="bg-blue-900 text-white pt-8 pb-12 px-4 sm:px-6 lg:px-8 print:bg-transparent print:text-blue-900 print:pt-0 print:pb-4 print:border-b-2 print:border-blue-900">
                <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center">
                    <div className="mb-4 md:mb-0">
                        <div className="flex items-center space-x-3 mb-2">
                            <Car className="w-8 h-8 text-blue-300 print:text-blue-900" />
                            <h1 className="text-3xl font-bold">{t.title}</h1>
                        </div>
                        <p className="text-blue-200 text-lg max-w-2xl print:text-slate-600 print:text-sm">
                            {t.subtitle}
                        </p>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col gap-2 items-end no-print">
                        {/* Language Switcher */}
                        <div className="flex bg-blue-800 p-1 rounded-lg">
                            {([
                                { code: 'en', label: 'EN' },
                                { code: 'da', label: 'DA' },
                                { code: 'tr', label: 'TR' },
                                { code: 'es', label: 'ES' }
                            ] as const).map(lang => (
                                <button
                                    key={lang.code}
                                    onClick={() => setLanguage(lang.code)}
                                    className={`px-3 py-1 rounded-md text-sm font-semibold transition-colors ${language === lang.code ? 'bg-white text-blue-900 shadow-sm' : 'text-blue-300 hover:text-white'
                                        }`}
                                >
                                    {lang.label}
                                </button>
                            ))}
                        </div>

                        <button
                            onClick={handlePrint}
                            className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg text-sm font-medium transition-colors"
                        >
                            <Printer className="w-4 h-4" />
                            {t.print_btn}
                        </button>
                    </div>
                </div>
            </header>

            <main className="max-w-5xl mx-auto -mt-8 px-4 sm:px-6 lg:px-8 space-y-6 print:mt-0 print:px-0">

                {/* Controls Container - Hidden on Print mostly, but we show selection */}
                <div className="space-y-4 no-print">
                    {/* Segment Selector */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {(Object.entries(SEGMENTS) as [SegmentKey, SegmentData][]).map(([key, data]) => (
                            <button
                                key={key}
                                onClick={() => loadDefaults(key, activePowertrain)}
                                className={`relative p-4 rounded-xl shadow-md transition-all text-left border-2 ${activeSegment === key
                                        ? 'bg-white border-blue-500 ring-2 ring-blue-200'
                                        : 'bg-white/90 border-transparent hover:bg-white hover:border-blue-300'
                                    }`}
                            >
                                <div className="font-bold text-lg text-slate-800">{t.segments[data.labelKey as keyof typeof t.segments]}</div>
                                {activeSegment === key && (
                                    <div className="absolute top-3 right-3 text-blue-500">
                                        <CheckCircle2 className="w-5 h-5" />
                                    </div>
                                )}
                            </button>
                        ))}
                    </div>

                    {/* Powertrain Selector */}
                    <div className="bg-white p-2 rounded-xl shadow-sm border border-slate-200 flex flex-wrap gap-2 justify-center">
                        {(Object.entries(POWERTRAIN_MODS) as [PowertrainKey, PowertrainData][]).map(([key, data]) => {
                            const Icon = key === 'ev' ? Zap : key === 'hybrid' ? Battery : Fuel;
                            return (
                                <button
                                    key={key}
                                    onClick={() => loadDefaults(activeSegment, key)}
                                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all ${activePowertrain === key
                                            ? 'bg-blue-100 text-blue-800 ring-1 ring-blue-300'
                                            : 'text-slate-600 hover:bg-slate-50'
                                        }`}
                                >
                                    <Icon className="w-4 h-4" />
                                    {t.powertrain[data.labelKey as keyof typeof t.powertrain]}
                                </button>
                            )
                        })}
                    </div>
                </div>

                {/* Print-only summary of selection */}
                <div className="hidden print:block mb-4 p-4 border border-slate-300 rounded">
                    <h3 className="font-bold">Valgte parametre:</h3>
                    <p>{t.segments[SEGMENTS[activeSegment].labelKey as keyof typeof t.segments]} - {t.powertrain[POWERTRAIN_MODS[activePowertrain].labelKey as keyof typeof t.powertrain]}</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

                    {/* LEFT COLUMN: Inputs (Hide some details in print if desired, but keeping for transparency) */}
                    <div className="lg:col-span-4 space-y-6 print:col-span-12 print:grid print:grid-cols-2 print:gap-4 print:space-y-0">

                        {/* Common Settings */}
                        <Card className="p-5 print:border-none print:shadow-none print:p-0">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="font-bold text-slate-800 flex items-center print:text-sm print:mb-2">
                                    <TrendingDown className="w-5 h-5 mr-2 text-blue-600 print:hidden" />
                                    {t.common.basis}
                                </h3>
                                {isCommonDirty && (
                                    <button
                                        onClick={resetCommon}
                                        className="flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-blue-600 bg-slate-100 hover:bg-blue-50 px-2 py-1 rounded-md transition-colors"
                                        title={t.reset}
                                    >
                                        <RotateCcw className="w-3 h-3" />
                                        {t.reset}
                                    </button>
                                )}
                            </div>
                            <InputGroup
                                label={t.common.period}
                                value={ownershipMonths}
                                onChange={setOwnershipMonths}
                                unit={t.common.unit_months}
                                step="6"
                            />
                            <InputGroup
                                label={t.common.driving}
                                value={kmPerYear}
                                onChange={setKmPerYear}
                                unit={t.common.unit_km}
                                step="1000"
                            />
                        </Card>

                        {/* Buy Inputs */}
                        <Card className="p-5 border-l-4 border-l-blue-600 print:border-none print:shadow-none print:p-0">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="font-bold text-blue-900 flex items-center print:text-sm print:mb-2">
                                    <PiggyBank className="w-5 h-5 mr-2 print:hidden" />
                                    {t.buy.title}
                                </h3>
                                {isBuyDirty && (
                                    <button
                                        onClick={resetBuy}
                                        className="flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-blue-600 bg-slate-100 hover:bg-blue-50 px-2 py-1 rounded-md transition-colors"
                                        title={t.reset}
                                    >
                                        <RotateCcw className="w-3 h-3" />
                                        {t.reset}
                                    </button>
                                )}
                            </div>
                            <InputGroup
                                label={t.buy.price}
                                value={buyPrice}
                                onChange={setBuyPrice}
                                unit="kr."
                                step="5000"
                            />
                            <InputGroup
                                label={`${t.buy.downpayment} (%)`}
                                value={buyDownpaymentPercent}
                                onChange={setBuyDownpaymentPercent}
                                unit="%"
                                type="number" // Changed from 'range'
                                min="0"
                                max="100"
                            />
                            <div className="text-right text-sm text-slate-500 -mt-3 mb-3 print:hidden">
                                {Math.round(Number(buyPrice) * (Number(buyDownpaymentPercent) / 100)).toLocaleString('da-DK')} kr.
                            </div>
                            <InputGroup
                                label={t.buy.interest}
                                value={loanInterest}
                                onChange={setLoanInterest}
                                unit="%"
                                step="0.1"
                                tooltip={t.tooltips.apr}
                            />
                            <InputGroup
                                label={t.buy.term}
                                value={loanTerm}
                                onChange={setLoanTerm}
                                unit={t.common.unit_months}
                                step="12"
                            />
                            <InputGroup
                                label={t.buy.dep_year1}
                                value={depreciationFirstYear}
                                onChange={setDepreciationFirstYear}
                                unit="%"
                                tooltip={activePowertrain === 'ev' ? t.dynamic_tooltips.ev_dep : t.dynamic_tooltips.ice_dep}
                            />
                            <InputGroup
                                label={t.buy.dep_sub}
                                value={depreciationSubsequent}
                                onChange={setDepreciationSubsequent}
                                unit="%"
                                tooltip={t.tooltips.dep_old}
                            />
                            <div className="mt-4 pt-4 border-t border-slate-100 print:mt-2 print:pt-2">
                                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 print:hidden">{t.buy.expenses}</div>
                                <InputGroup label={t.buy.insurance} value={buyInsurance} onChange={setBuyInsurance} unit="kr." />
                                <InputGroup label={t.buy.tax} value={greenTax} onChange={setGreenTax} unit="kr." tooltip={activePowertrain === 'ev' ? t.dynamic_tooltips.ev_tax : t.dynamic_tooltips.ice_tax} />
                            </div>
                        </Card>

                        {/* Lease Inputs */}
                        <Card className="p-5 border-l-4 border-l-emerald-600 print:border-none print:shadow-none print:p-0">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="font-bold text-emerald-900 flex items-center print:text-sm print:mb-2">
                                    <RefreshCcw className="w-5 h-5 mr-2 print:hidden" />
                                    {t.lease.title}
                                </h3>
                                {isLeaseDirty && (
                                    <button
                                        onClick={resetLease}
                                        className="flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-emerald-600 bg-slate-100 hover:bg-emerald-50 px-2 py-1 rounded-md transition-colors"
                                        title={t.reset}
                                    >
                                        <RotateCcw className="w-3 h-3" />
                                        {t.reset}
                                    </button>
                                )}
                            </div>
                            <InputGroup
                                label={t.lease.monthly}
                                value={leaseMonthly}
                                onChange={setLeaseMonthly}
                                unit="kr."
                                step="100"
                            />
                            <InputGroup
                                label={t.lease.downpayment}
                                value={leaseDownpayment}
                                onChange={setLeaseDownpayment}
                                unit="kr."
                                step="1000"
                            />
                            <div className="mt-4 pt-4 border-t border-slate-100 print:mt-2 print:pt-2">
                                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 print:hidden">{t.lease.expenses}</div>
                                <InputGroup label={t.lease.insurance} value={leaseInsurance} onChange={setLeaseInsurance} unit="kr." tooltip={t.tooltips.lease_ins} />
                            </div>
                        </Card>
                    </div>

                    {/* RIGHT COLUMN: Results */}
                    <div className="lg:col-span-8 space-y-6 print:col-span-12 print:space-y-8">

                        {/* Verdict Card */}
                        <Card className={`p-6 border-2 ${winner === 'buy' ? 'border-blue-100 bg-blue-50/50' : 'border-emerald-100 bg-emerald-50/50'} print:border print:bg-white`}>
                            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                                <div className="flex-1">
                                    <h2 className="text-2xl font-bold text-slate-800 mb-2">
                                        {t.results.cheapest} <span className={winner === 'buy' ? 'text-blue-600' : 'text-emerald-600'}>{winner === 'buy' ? t.results.buy_verb : t.results.lease_verb}</span>
                                    </h2>
                                    <p className="text-slate-600">
                                        {t.results.save_text} <span className="font-semibold">{ownershipMonths} {t.common.months}</span> {t.results.save_amount} <span className="font-bold text-slate-900">{Math.round(savings).toLocaleString('da-DK')} kr.</span> {t.results.total_cost}.
                                    </p>
                                </div>

                                <div className="flex flex-col gap-3 min-w-[200px] print:hidden">
                                    <div className="bg-white p-3 rounded-lg shadow-sm border border-slate-100">
                                        <div className="text-xs text-slate-500 uppercase font-semibold">{t.results.monthly_tco}</div>
                                        <div className={`text-xl font-bold ${winner === 'buy' ? 'text-green-600' : 'text-slate-800'}`}>
                                            {Math.round(results.buy.monthlyTco).toLocaleString('da-DK')} kr.
                                            <span className="text-xs font-normal text-slate-400 ml-1">{t.results.buy_label}</span>
                                        </div>
                                    </div>
                                    <div className="bg-white p-3 rounded-lg shadow-sm border border-slate-100">
                                        <div className="text-xs text-slate-500 uppercase font-semibold">{t.results.monthly_tco}</div>
                                        <div className={`text-xl font-bold ${winner === 'lease' ? 'text-green-600' : 'text-slate-800'}`}>
                                            {Math.round(results.lease.monthlyTco).toLocaleString('da-DK')} kr.
                                            <span className="text-xs font-normal text-slate-400 ml-1">{t.results.lease_label}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Card>

                        {/* Comparison Table */}
                        <Card className="p-0 print:break-inside-avoid">
                            <div className="bg-slate-50 p-4 border-b border-slate-200 print:bg-white print:border-b-2 print:border-black">
                                <h3 className="font-bold text-slate-800">{t.results.details}</h3>
                            </div>
                            <div className="p-4 sm:p-6">
                                <ResultRow label="" buyValue={t.results.buy_verb} leaseValue={t.results.lease_verb} isHeader />

                                <div className="my-4">
                                    <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 print:hidden">{t.results.one_time}</div>
                                    <ResultRow label={t.buy.downpayment} buyValue={results.buy.downPayment} leaseValue={results.lease.downPayment} />
                                </div>

                                <div className="my-4">
                                    <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 print:hidden">{t.results.liquidity}</div>
                                    <ResultRow label={`${t.lease.monthly}/${t.buy.title}`} buyValue={results.buy.cashFlowMonthly} leaseValue={results.lease.cashFlowMonthly} />
                                </div>

                                <div className="my-4">
                                    <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 print:hidden">{t.results.hidden}</div>
                                    <ResultRow label={t.results.depreciation} buyValue={results.buy.depreciation} leaseValue={0} />
                                    <ResultRow label={t.results.interest} buyValue={results.buy.interest} leaseValue={0} />
                                    <ResultRow label={t.results.lease_total} buyValue={0} leaseValue={results.lease.tco - results.lease.downPayment - (results.lease.tco - results.lease.downPayment - (Number(leaseMonthly) * Number(ownershipMonths)))} />
                                    <ResultRow label={t.results.opportunity} buyValue={results.buy.tco - results.buy.depreciation - results.buy.interest - (results.buy.tco - results.buy.depreciation - results.buy.interest - 2000)} leaseValue={results.lease.tco - (results.lease.tco - 1000)} />
                                </div>

                                <div className="mt-6 pt-4 border-t-2 border-slate-100 print:border-slate-800">
                                    <ResultRow
                                        label={t.results.tco_total}
                                        buyValue={results.buy.tco}
                                        leaseValue={results.lease.tco}
                                        highlight
                                        isHeader
                                    />
                                    <div className="flex justify-between text-sm text-slate-500 px-2 mt-2">
                                        <span>{t.results.equity}: {Math.round(results.buy.equity).toLocaleString()} kr.</span>
                                        <span>{t.results.equity_sub}</span>
                                    </div>
                                </div>
                            </div>
                        </Card>

                        {/* Methodology Section */}
                        <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 print:border print:bg-white print:break-inside-avoid">
                            <div className="flex items-center gap-3 mb-4">
                                <BookOpen className="w-6 h-6 text-slate-700" />
                                <h3 className="font-bold text-lg text-slate-900">{t.methodology.title}</h3>
                            </div>

                            <p className="text-sm text-slate-600 mb-6 italic">
                                {t.methodology.intro}
                            </p>

                            <div className="space-y-6">
                                <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
                                    <div className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-2">Formula</div>
                                    <p className="font-mono text-sm text-slate-800 bg-slate-50 p-2 rounded border border-slate-100">
                                        {t.methodology.tco_def}
                                    </p>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <h4 className="font-bold text-slate-800 mb-2 flex items-center">
                                            <PiggyBank className="w-4 h-4 mr-2 text-blue-600" />
                                            {t.methodology.buy_logic_title}
                                        </h4>
                                        <p className="text-sm text-slate-600 leading-relaxed">
                                            {t.methodology.buy_logic_desc}
                                        </p>
                                    </div>

                                    <div>
                                        <h4 className="font-bold text-slate-800 mb-2 flex items-center">
                                            <RefreshCcw className="w-4 h-4 mr-2 text-emerald-600" />
                                            {t.methodology.lease_logic_title}
                                        </h4>
                                        <p className="text-sm text-slate-600 leading-relaxed">
                                            {t.methodology.lease_logic_desc}
                                        </p>
                                    </div>
                                </div>

                                <div className="border-t border-slate-200 pt-4 mt-2">
                                    <h4 className="font-bold text-slate-800 mb-2 flex items-center">
                                        <TrendingDown className="w-4 h-4 mr-2 text-red-500" />
                                        {t.methodology.breakeven_logic_title}
                                    </h4>
                                    <p className="text-sm text-slate-600 leading-relaxed">
                                        {t.methodology.breakeven_logic_desc}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Breakeven Chart - Moved to Bottom Full Width */}
                <div className="mt-6">
                    <Card className="p-5 print:break-inside-avoid">
                        <h4 className="font-bold text-slate-700 mb-2 text-center">{t.results.breakeven_title}</h4>
                        <p className="text-xs text-slate-500 text-center mb-4">{t.results.breakeven_desc}</p>
                        <div className="h-96 w-full">
                            {mounted ? (
                                <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                                    <LineChart
                                        data={breakevenData.data}
                                        margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                                    >
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis dataKey="name" label={{ value: t.results.chart_month, position: 'insideBottomRight', offset: -5 }} />
                                        <YAxis yAxisId="left" tickFormatter={(val) => `${val / 1000}k`} label={{ value: t.results.chart_cost_axis, angle: -90, position: 'insideLeft' }} />
                                        <YAxis yAxisId="right" orientation="right" tickFormatter={(val) => `${val / 1000}k`} />
                                        <RechartsTooltip formatter={(value) => Math.round(Number(value)).toLocaleString()} />
                                        <Legend verticalAlign="top" height={36} />
                                        <Line yAxisId="left" type="monotone" dataKey={t.results.buy_label} stroke="#2563eb" strokeWidth={2} dot={false} activeDot={{ r: 8 }} />
                                        <Line yAxisId="left" type="monotone" dataKey={t.results.lease_label} stroke="#10b981" strokeWidth={2} dot={false} activeDot={{ r: 8 }} />
                                        <Line yAxisId="right" type="monotone" dataKey={t.results.chart_savings_buy} stroke="#f59e0b" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                                        <Line yAxisId="right" type="monotone" dataKey={t.results.chart_savings_lease} stroke="#8b5cf6" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                                        {breakevenData.breakevenPoint && (
                                            <ReferenceDot
                                                yAxisId="left"
                                                x={breakevenData.breakevenPoint}
                                                y={Number(breakevenData.data.find(d => d.name === breakevenData.breakevenPoint)?.[t.results.buy_label])}
                                                r={6}
                                                fill="#ef4444"
                                                stroke="none"
                                            >
                                                <Label value={t.results.breakeven_point} position="top" />
                                            </ReferenceDot>
                                        )}
                                    </LineChart>
                                </ResponsiveContainer>
                            ) : (
                                <div className="h-full w-full bg-slate-50 rounded-lg animate-pulse" />
                            )}
                        </div>
                    </Card>
                </div>
            </main>
        </div>
    );
}