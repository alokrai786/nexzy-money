# SIP & Mutual Funds Calculators (10 Calculators)

## 1. SIP (SIP) - Systematic Investment Plan Calculator
**Purpose:** Systematic Investment Plan calculator with regular, step-up, and goal modes.

**Core Formula (Future Value of SIP):**
```
FV = P × ((1 + r)^n - 1) / r × (1 + r)
```
Where:
- FV = Future value at end of investment
- P = Monthly SIP amount
- r = Expected annual return / 12 / 100 (monthly rate)
- n = Total number of months invested

**Three Modes:**
1. **Regular SIP:** Fixed monthly investment
2. **Step-up SIP:** Annual percentage increase in SIP amount
3. **Goal mode:** Determine required SIP to reach target amount

**Example:** Monthly ₹10,000 SIP for 15 years at 12% annual return:
- FV ≈ ₹63.9 Lakhs
- Total invested: ₹18 Lakhs (₹10,000 × 12 × 15)
- Wealth gained: ₹45.9 Lakhs

---

## 2. Step-Up SIP (STEP_UP_SIP) - Annual Increase Simulator
**Purpose:** Simulates annual percentage increases in monthly SIP contribution.

**Formula with Step-up:**
```
FV = P × ((1 + r)^n - 1) / r × (1 + r) + P × step-up % × ∑(1 + r)^(n-i)
```

**Where the step-up compounding accounts for annual increases.**

**Example:** Start with ₹10,000/month, 10% annual step-up, 15 years at 12% return:
- Final corpus ≈ ₹1.12 Crores (vs ₹63.9 Lakhs for regular SIP)
- Total invested: ₹25.5 Lakhs (increasing contributions)
- Wealth gained: ₹86.5 Lakhs

---

## 3. SWP (SWP) - Systematic Withdrawal Plan
**Purpose:** Systematic Withdrawal Plan for monthly retirement cashflow and corpus longevity.

**Core Formula:**
```
Remaining Corpus = Initial Corpus × (1 + r)^n - PMT × (((1 + r)^n - 1) / r × (1 + r))
```
Where:
- PMT = Monthly withdrawal amount
- r = Expected return rate / 12

**Key Questions Answered:**
- How long will my corpus last with monthly withdrawals?
- What withdrawal rate is sustainable?
- Impact of market returns on corpus longevity

**Example:** ₹1 Crore corpus, 10% expected return, ₹50,000/month withdrawal:
- Corpus lasts ≈ 25 years
- If withdrawal increases with inflation (7%): Lasts ≈ 20 years

---

## 4. Lumpsum (LUMPSUM) - One-time Investment Calculator
**Purpose:** One-time mutual fund compounding with inflation adjustment and doubling time.

**Formula:**
```
FV = P × (1 + r)^n
```
Where:
- FV = Future value
- P = One-time principal investment
- r = Expected annual return
- n = Number of years

**Inflation Adjustment (Real Return):**
```
Real Return = (1 + Nominal Rate) / (1 + Inflation Rate) - 1
```

**Example:** ₹10 Lakhs one-time investment for 15 years at 12% return, 6% inflation:
- Nominal FV: ₹54.7 Lakhs
- Real FV (adjusted for inflation): ₹28.4 Lakhs (in today's value)
- Wealth gained: ₹44.7 Lakhs

---

## 5. CAGR (CAGR) - Compound Annual Growth Rate Calculator
**Purpose:** Compound Annual Growth Rate and absolute return calculator.

**CAGR Formula:**
```
CAGR = (FV / PV)^(1/n) - 1
```
Where:
- FV = Final value
- PV = Initial investment
- n = Number of years

**Absolute Return:**
```
Absolute Return = (FV - PV) / PV × 100%
```

**Example:** Invest ₹1 Lakh, after 3 years value ₹1.4 Lakhs:
- CAGR = (1.4/1)^(1/3) - 1 = 11.87% annually
- Absolute return = 40%

---

## 6. Bank Deposits (FD) - Fixed Deposit Calculator
**Purpose:** Fixed Deposit and quarterly-compounding return estimator.

**Simple FD Formula:**
```
Maturity Amount = P × (1 + r/100)^n
```
Where:
- P = Principal amount
- r = Annual interest rate
- n = Number of years

**Quarterly Compounding:**
```
Maturity Amount = P × (1 + r/4/100)^(4n)
```

**Tax Deducted at Source (TDS):**
- TDS applicable if interest > ₹40,000/year (₹50,000 for senior citizens)
- Form 15G/15H submission to avoid TDS

**Example:** ₹10 Lakhs FD at 7% for 5 years:
- Simple interest maturity: ₹13.5 Lakhs
- Quarterly compounding: ₹13.6 Lakhs
- Interest earned: ₹3.5-3.6 Lakhs

---

## 7. RD (RD) - Recurring Deposit Calculator
**Purpose:** Recurring Deposit calculator with quarterly compounding.

**RD Formula:**
```
Maturity Amount = P × [(1 + r/100)^n - 1] / (1 - (1 + r/100)^(-1/12)) × (1 + r/100)^(1/12)
```
Where P = Monthly installment, r = annual rate, n = number of months

**Alternative Simple Formula:**
```
Maturity Amount = P × n × (1 + r/2/100)  [approx for small periods]
```

**Example:** ₹1,000/month RD for 3 years at 7%:
- Maturity amount ≈ ₹38,788 (quarterly compounding)
- Total invested: ₹36,000 (₹1,000 × 12 × 3)
- Interest earned: ₹2,788

---

## 8. Stock Average (STOCK_AVERAGE) - Multi-lot Stock Purchase Averaging
**Purpose:** Multi-lot stock purchase averaging, break-even price, and P&L impact.

**Average Price Formula:**
```
Average Price = Total Invested Amount / Total Shares Owned
```

**Break-even Price:** The price at which you neither make profit nor loss.

**P&L Calculation:**
```
P&L % = (Current Price - Average Price) / Average Price × 100
P&L Amount = (Current Price - Average Price) × Total Shares
```

**Example:**
- Buy 10 shares at ₹100 = ₹1,000
- Buy 10 shares at ₹80 = ₹800
- Total: 20 shares for ₹1,800
- Average price = ₹1,800 / 20 = ₹90
- If current price ₹95: P&L = (95-90) × 20 = ₹100 profit (5.56%)

---

## 9. Stock P&L (STOCK_PROFIT_LOSS) - Equity Profit/Loss Calculator
**Purpose:** Realized and unrealized equity profit/loss, net return %, and break-even price.

**Realized P&L (Sold Shares):**
```
Realized P&L = (Sell Price - Buy Price) × Shares Sold
Realized Return % = (Sell Price / Buy Price - 1) × 100
```

**Unrealized P&L (Current Holdings):**
```
Unrealized P&L = (Current Price - Buy Price) × Total Shares
Unrealized Return % = (Current Price / Buy Price - 1) × 100
```

**Example:**
- Bought 100 shares at ₹200 = ₹20,000
- Current price ₹250: Unrealized P&L = (250-200) × 100 = ₹5,000 (25%)
- Sold at ₹230: Realized P&L = (230-200) × 100 = ₹3,000 (15%)

---

## 10. Dividend Yield (DIVIDEND_INCOME) - Dividend Income Calculator
**Purpose:** Annual/monthly dividend income, current yield, yield-on-cost (YoC), and multi-year projections.

**Key Formulas:**
```
Dividend Yield % = (Annual Dividend per Share / Current Stock Price) × 100
Annual Dividend Income = Number of Shares × Annual Dividend per Share
Monthly Income = Annual Dividend Income / 12

Yield-on-Cost (YoC) = (Annual Dividend per Share at Purchase / Original Purchase Price) × 100
```

**Dividend Growth Projection:**
```
Future Dividend = Current Dividend × (1 + Growth Rate)^Years
Future Income = Future Dividend × Number of Shares
```

**Example:** 100 shares bought at ₹100, current price ₹150, ₹5/annual dividend per share:
- Current yield: (5/150) × 100 = 3.33%
- Yield-on-cost: (5/100) × 100 = 5%
- Annual income: 100 × 5 = ₹500
- Monthly income: ₹41.67

If dividend grows at 10% annually:
- Year 2 income: ₹550
- Year 5 income: ₹805
- Year 10 income: ₹1,229