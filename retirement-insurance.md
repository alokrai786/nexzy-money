# Retirement & Insurance Calculators (7 Calculators)

## 1. Retire (RETIREMENT) - Inflation-adjusted Retirement Corpus Planner
**Purpose:** Retirement corpus planner with Lean, Standard, and Fat FIRE readiness.

**Key Inputs:**
- Current age and retirement age
- Current annual expenses
- Expected retirement age
- Inflation rate (typically 5-7%)
- Expected post-retirement return on investments (6-8%)
- Desired lifestyle: Lean, Standard, or Fat FIRE

**Corpus Calculation Formula:**
```
Required Corpus = Annual Expenses at Retirement × Number of Years in Retirement × Inflation Adjustment
```

Where:
- Annual Expenses at Retirement = Current Expenses × (1 + Inflation)^(Retirement Age - Current Age)
- Number of Years in Retirement = Life Expectancy - Retirement Age
- Safe Withdrawal Rate (SWR): 4% rule (safe), 3-3.5% for conservative approach

**Lifestyle Categories:**
- **Lean FIRE:** Lower expenses, smaller corpus (~25× annual expenses at 4% SWR)
- **Standard FIRE:** Moderate expenses, standard corpus
- **Fat FIRE:** Higher expenses, larger corpus for luxury lifestyle

**Example:** Current expenses ₹10 Lakh/year, retirement at 60 (current age 30), life expectancy 85, 6% returns, 6% inflation:
- Years to retirement: 30
- Expenses at retirement: ₹10L × (1.06)^30 ≈ ₹57.4 Lakh/year
- Retirement duration: 25 years
- Required corpus at 4% SWR: ₹57.4L × 25 = ₹14.35 Crores
- Required corpus at 3.5% SWR (conservative): ₹57.4L × 28.6 = ₹16.4 Crores

---

## 2. FIRE Engine (FIRE_ENGINE) - Lean/Standard/Fat FIRE Target Simulator
**Purpose:** Dedicated Lean, Standard, and Fat FIRE corpus target and Safe Withdrawal Rate (SWR) simulator.

**Interactive Simulation:**
- Adjust savings rate slider (10-70%)
- Adjust expected return (3-10%)
- Adjust inflation (2-8%)
- Adjust target lifestyle

**Outputs:**
- Time to reach FIRE target
- Required monthly savings
- Projected corpus growth chart
- Safe withdrawal rate validation

**Formula for Monthly Savings Needed:**
```
Monthly Savings = (Required Corpus - Current Investments) / Years to Retirement × 12
```

**With Employer Match and Salary Growth:**
- Accounts for annual salary increments (typically 8-10%)
- Employer PF/401k matching contributions
- Optimizes savings rate based on take-home impact

**Example:** 25-year-old aiming for Standard FIRE:
- Current investments: ₹10 Lakhs
- Annual expenses: ₹6 Lakh
- Target corpus (25×): ₹1.5 Crores
- Monthly savings needed @ 8% return: ~₹35,000/month
- Time to FIRE: ~17 years (at age 42)

---

## 3. NPS (NPS) - National Pension System Maturity Calculator
**Purpose:** NPS maturity corpus, 60% lump sum ÷ 40% annuity split, and 80CCD tax benefits.

**NPS Structure:**
- Tier-I account (mandatory, retirement-focused)
- Tier-II account (voluntary, flexible withdrawals)
- Government contribution matching (10% of salary for central govt employees)

**Contribution Rules:**
- Minimum annual contribution: ₹1,000
- Minimum per contribution: ₹500
- Tax benefit under Section 80CCD(1): Up to ₹1.5 Lakh (within ₹10 Lakh overall 80C limit)
- Additional tax benefit under Section 80CCD(1B): Up to ₹50,000 (total max ₹2 Lakh)
- Employer contribution tax-free under Section 80CCD(2)

**Maturity at Age 60:**
```
Lump Sum (60%) = Corpus × 0.60
Annuity (40%) = Corpus × 0.40 Used to purchase annuity plan
```

**Return Assumptions:** Typically 8-10% expected return (market-linked)

**Example:** Monthly contribution ₹5,000 for 35 years (age 25 to 60):
- At 8% return: Corpus ≈ ₹1.74 Crores
- Lump sum at 60: ₹1.04 Crores (60%)
- Annuity amount: ₹70 Lakhs (40%)
- Annual annuity income (approx @ 6%): ₹4.2 Lakhs/year or ₹35,000/month

**80CCD Tax Benefits:**
- Employee contribution: Up to ₹1.5 Lakh deduction
- Employer contribution: Up to 10% of salary (tax-free)
- Total potential tax saving: Significant for high tax brackets

---

## 4. NPS Vatsalya (NPS_VATSALYA) - Minor Pension Scheme Projector
**Purpose:** PFRDA minor pension scheme projector until age 18 with Tier-I transition modeling.

**Scheme Features:**
- For minor children (birth to 18 years)
- Parent/guardian contributes until child turns 18
- Corpus transferred to regular NPS Tier-I when child turns 18
- Tax benefits under Section 80CCD(1)

**Contribution Options:**
- Monthly, quarterly, or annual contributions
- Flexible amounts (minimum ₹1,000/year)
- Investment choices (auto-life cycle or active choice)

**Projection Formula:**
```
Corpus at 18 = Monthly Contribution × [(1 + r)^n - 1] / r × (1 + r)
```
Where n = number of months until 18, r = monthly return rate

**Example:** Monthly contribution ₹2,000 from birth until 18:
- 18 years = 216 months
- At 8% annual return (0.67% monthly): Corpus ≈ ₹8.5 Lakhs
- At 10% annual return: Corpus ≈ ₹10.8 Lakhs

**Transition at 18:**
- Corpus transferred to regular NPS Tier-I
- Can continue contributions or let it grow
- Benefit from additional 10+ years of compounding

---

## 5. EPF (EPF) - Employee Provident Fund Maturity Calculator
**Purpose:** Employee Provident Fund maturity calculator at 8.25% p.a. (employee + employer + EPS split).

**EPF Structure:**
- **Employee Contribution:** 12% of Basic + DA
- **Employer Contribution:** 12% of Basic + DA, split as:
  - 3.67% to EPF
  - 8.33% to EPS (Pension Scheme)
- **Current Rate:** 8.25% p.a. (declared by EPFO)

**Maturity Calculation:**
```
EPF Maturity = (Monthly Contribution × [(1 + r)^n - 1] / r × (1 + r)) + Opening Balance
```
Where:
- Monthly Contribution = (Basic + DA) × 12% (employee share)
- r = 8.25% / 12 / 100 (monthly rate)
- n = Number of months served

**EPS Pension Benefits:**
- Service ≤ 10 years: No pension benefit
- Service > 10 years: Pension calculated separately
- Withdrawal options at age 58 or later

**Example:** Employee with ₹30,000 Basic + DA, 25 years service:
- Monthly EPF contribution: ₹3,600 (12% of ₹30,000)
- Monthly EPS contribution: ₹990 (3.67% of ₹30,000, capped)
- Total monthly contribution: ₹4,590

**EPF Maturity after 25 years (300 months) at 8.25%:**
- Corpus ≈ ₹35-40 Lakhs (depending on salary increases)
- EPS pension: Based on formula (15 × Years of Service × Average Salary / 70)

---

## 6. PPF (PPF) - Public Provident Fund Calculator
**Purpose:** Public Provident Fund 7.1% tax-free compounding calculator across 15+ years.

**PPF Features:**
- **Tenure:** 15 years (extendable in blocks of 5 years)
- **Interest Rate:** Currently 7.1% p.a. (quarterly declared by Govt)
- **Tax Status:** EEE (Exempt-Exempt-Exempt) - tax-free investment, growth, and withdrawal
- **Minimum Contribution:** ₹500/year
- **Maximum Contribution:** ₹1.5 Lakh/year (within Section 80C limit)

**Maturity Amount Formula:**
```
Maturity = P × [(1 + r)^n - 1] / r × (1 + r)
```
Where:
- P = Annual contribution
- r = 7.1% / 100 (annual rate, compounded yearly for simplicity)
- n = Number of years (15 or multiples)

**Example:** Annual contribution ₹1.5 Lakh for 15 years at 7.1%:
- Total invested: ₹22.5 Lakhs
- Maturity amount ≈ ₹44.8 Lakhs
- Interest earned: ₹22.3 Lakhs (tax-free!)

**Extended Period (20 years):**
- Total invested: ₹30 Lakhs
- Maturity ≈ ₹73.5 Lakhs

**Example with Premature Withdrawal:**
- After 7 years: Can withdraw partially
- After 15 years: Full withdrawal allowed
- Loan available from 3rd year onward

---

## 7. Sukanya (SSY) - Girl Child Savings Calculator
**Purpose:** Sukanya Samriddhi Yojana (8.2% tax-free) girl-child savings and 21-year maturity planner.

**SSY Features:**
- **Eligibility:** Girl child below 10 years of age
- **Account Limits:** Maximum 2 accounts per girl child (twins allow 3)
- **Tenure:** 21 years from account opening or marriage after 18 years
- **Tax Status:** EEE (Exempt-Exempt-Exempt)
- **Current Rate:** 8.2% p.a. (quarterly reviewed)

**Contribution Rules:**
- Minimum: ₹250/year
- Maximum: ₹1.5 Lakh/year (within Section 80C limit)
- Contributions allowed until child turns 15 years
- After 15: Account continues but no contributions, matures at 21

**Maturity Formula:**
```
Maturity = P × [(1 + r)^n - 1] / r × (1 + r)
```

**Example:** Monthly contribution ₹1,000 (₹12,000/year) from age 0 to 15 (15 years):
- Total invested: ₹1.8 Lakhs
- At 8.2% return: Value at 15 ≈ ₹3.17 Lakhs
- Continue without contributions till 21 (6 more years)
- Maturity at 21 ≈ ₹4.5-4.8 Lakhs

**Example:** Monthly contribution ₹2,500 (₹30,000/year) from age 0 to 15:
- Total invested: ₹4.5 Lakhs
- At 8.2%: Maturity at 21 ≈ ₹11.25-11.75 Lakhs

**Withdrawal at 18 (for marriage/education):**
- Up to 50% of corpus can be withdrawn for marriage/education after age 18
- Requires account to be at least 5 years old (i.e., opened before age 13)