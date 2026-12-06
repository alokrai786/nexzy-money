# Tax & Salary Calculators (9 Calculators)

## 1. Income Tax (INCOME_TAX) - FY 2026-27 Regime Comparison
**Purpose:** New vs. Old Regime comparison for Financial Year 2026-27 (Assessment Year 2027-28).

**Key Features:**
- New Regime: Slabs updated with standard deduction
- Old Regime: Existing slabs with deductions/exemptions

**Tax Slabs (New Regime FY 2026-27):**
- Up to ₹3 Lakh: NIL
- ₹3-7 Lakh: 5% (with ₹75,000 standard deduction)
- ₹7-10 Lakh: 10%
- ₹10-12 Lakh: 15%
- ₹12-15 Lakh: 20%
- Above ₹15 Lakh: 30%

**Rebate under Section 87A:**
- Tax rebate up to ₹12 Lakh total income (full rebate)
- Partial rebate for income between ₹12-12.75 Lakh

**Marginal Relief:** For income between ₹12-12.75 Lakh, tax + cess is capped so you don't pay more than the amount exceeding ₹12 Lakh.

**4% Cess:** Applied on total tax amount.

**Old Regime Deductions Available:**
- Section 80C: Up to ₹1.5 Lakh (PPF, EPF, LIC, tuition fees, etc.)
- Section 80D: Health insurance premium
- Home loan interest under Section 24(b): Up to ₹2 Lakh
- HRA exemption
- Standard deduction: ₹50,000 (old regime had this too, but new has higher slabs)

**Comparison Example:** ₹15 Lakh annual income:
- New Regime tax: ~₹1.95 Lakh (simplified)
- Old Regime tax with deductions: Could be lower if maximising 80C, HRA, etc.

---

## 2. HRA (HRA) - House Rent Allowance Tax Exemption
**Purpose:** Section 10(13A) HRA exemption for Metro and Non-Metro cities.

**Exemption Formula (Minimum of 3):**
1. **Actual HRA received** from employer
2. **50% of [Salary + DA]** (Metro cities)
3. **40% of [Salary + DA]** (Non-Metro cities)

**Where:**
- Salary = Basic salary + Dearness Allowance
- DA = Dearness Allowance (if applicable)

**Example:** Metro city employee:
- Basic + DA: ₹30,000/month
- Actual HRA received: ₹15,000/month
- 50% of salary: ₹15,000/month
- Exemption: Minimum of ₹15,000, ₹15,000, actual → ₹15,000/month
- Annual exemption: ₹1,80,000

**Non-Metro Example:**
- Same salary: 40% of ₹30,000 = ₹12,000/month
- Annual exemption: ₹1,44,000

---

## 3. Cap Gains (CAPITAL_GAINS) - FY 2026-27 Capital Gains Tax
**Purpose:** STCG (20%) and LTCG (12.5%) capital gains tax across stocks, property, and crypto.

**Short-Term Capital Gains (STCG):**
- Holding period ≤ 12 months for listed stocks/equity funds
- Taxed at normal income tax slab rates (no separate 20% rate for STCG in equity)
- Actually: STCG on equity shares taxed at 20% with indexation benefit removed

Wait, let me correct this:

**Actually for Equity Shares:**
- STCG (≤ 12 months): 20% (with indexation benefit not available since April 2018)
- LTCG (> 12 months): 12.5% or 10% (above ₹1.25 Lakh exemption)

**Correction:**
- LTCG up to ₹1.25 Lakh per year: NIL
- LTCG above ₹1.25 Lakh: 12.5% (without indexation)
- STCG: Added to income and taxed at slab rates, OR 20% without indexation for certain assets

**Property Capital Gains:**
- Short-term (≤ 2 years): Taxed at normal slab rates
- Long-term (> 2 years): 12.5% without indexation OR 20% with indexation (chooser option)
- Exemption under Section 54/54F for reinvestment

**Crypto (Virtual Digital Assets):**
- Flat 30% tax on all gains (no deductions except cost of acquisition)
- 4% cess on tax
- 1% TDS on sales above ₹50,000 (₹10,000 in specified cases)

---

## 4. Crypto Tax (CRYPTO_TAX) - Virtual Digital Assets Taxation
**Purpose:** Section 115BBH flat 30% tax + 4% cess and 1% TDS u/s 194S.

**Key Provisions:**
- **Tax Rate:** 30% on all net gains from VDAs (virtual digital assets)
- **No deductions:** Only cost of acquisition is deductible, no other expenses allowed
- **4% Cess:** Total tax liability × 4%
- **1% TDS:** Collected at source on sales > ₹50,000 in a financial year
- **Losses:** Cannot be set off against other income or carried forward

**TDS Applicability:**
- TDS @ 1% on transfer of VDAs
- Threshold: ₹50,000 for specified persons, ₹10,000 for others
- Deductor collects TDS, depositor claims in ITR

**Example:** ₹1 Lakh profit from Bitcoin sale:
- Tax @ 30%: ₹30,000
- Cess @ 4%: ₹1,200
- Total tax: ₹31,200
- If TDS already deducted @ 1% (₹1,000): Pay remaining ₹30,200 in ITR

---

## 5. In-Hand Salary (CTC_INHAND) - CTC to Take-Home Conversion
**Purpose:** Converts annual CTC to monthly take-home pay with PF, tax, and allowance breakdowns.

**CTC Components:**
```
CTC = Basic + HRA + Conveyance + Medical + Special + PF (Employer) + Perquisites
```

**Take-Home Salary Calculation:**
```
Gross Salary = CTC - PF (Employee) - PF (Employer)
Taxable Income = Gross Salary - exemptions (HRA, standard deduction, etc.)
Tax Liability = Calculate as per income tax slabs
Net Take-Home = Gross Salary - Tax - Employee PF
```

**Typical PF Split:**
- Employee contributes 12% of Basic + DA
- Employer contributes 12%: 3.67% to EPF, 8.33% to EPS

**Example:** ₹12 Lakh CTC:
- Basic (50%): ₹6 Lakh
- HRA (40% of basic): ₹2.4 Lakh
- Conveyance: ₹24,000/year
- Medical: ₹15,000/year
- PF Employee (12% of basic): ₹72,000/year
- PF Employer: ₹72,000/year
- Gross salary: ₹12 Lakh - ₹72,000 = ₹11.28 Lakh

**Tax Calculation (New Regime):**
- Taxable after exemptions ≈ ₹10 Lakh
- Tax ≈ ₹78,000 (approx)
- Net take-home ≈ ₹11.28 Lakh - ₹78,000 = ₹10.5 Lakh/year or ₹87,500/month

---

## 6. Salary Hike (SALARY_HIKE) - Revised CTC and Net Bump Calculator
**Purpose:** Calculates revised CTC and actual net in-hand monthly bump after tax.

**Input:**
- Current CTC
- Current in-hand salary
- Hike percentage (CTC increase)
- New company CTC structure

**Output:**
- Revised CTC amount
- Revised in-hand salary
- Actual percentage increase in take-home (after tax)
- Monthly bump amount

**Formula:**
```
Revised CTC = Current CTC × (1 + Hike %)
Revised Gross = Revised CTC - Revised PF
Tax on Revised = Calculate as per new slabs
Revised Net = Revised Gross - Tax - Revised Employee PF
Actual Hike % = (Revised Net - Current Net) / Current Net × 100
Monthly Bump = Revised Net - Current Net
```

**Example:** Current CTC ₹15 Lakh, hike 10%:
- Revised CTC: ₹16.5 Lakh
- If new company has better tax structure, actual hike in hand could be 8-12%
- If similar structure, actual hike might be 7-9% after tax impact

---

## 7. Compare Offers (JOB_OFFER_COMPARE) - Side-by-Side Job Offer Comparison
**Purpose:** Compare two job offers across fixed pay, variable bonus, PF, tax, and take-home.

**Comparison Parameters:**
1. **Fixed Pay:** Base salary component
2. **Variable Bonus:** Performance bonus, variable pay
3. **PF:** Provident Fund percentage and impact
4. **Tax:** Estimated tax liability based on slabs
5. **Other Allowances:** Conveyance, medical, HRA, etc.
6. **Total Benefits:** Stock options, insurance, other perks

**Output:**
- Side-by-side comparison table
- Monthly take-home for each offer
- Annual total compensation
- Tax impact analysis
- Recommendation based on net benefit

**Example Comparison:**
| Component | Offer A | Offer B |
|-----------|---------|---------|
| Fixed CTC | ₹15 LPA | ₹16 LPA |
| Bonus | ₹2 LPA | ₹1.5 LPA |
| Total CTC | ₹17 LPA | ₹17.5 LPA |
| Estimated Tax | ₹3.5 LPA | ₹4.0 LPA |
| Take-Home | ₹13.5 LPA | ₹13.5 LPA |
| Monthly In-hand | ₹11,250 | ₹11,250 |

*Note: Same take-home but different work-life balance, growth opportunities*

---

## 8. Gratuity (GRATUITY) - Statutory Payout Calculator
**Purpose:** Statutory payout under the Payment of Gratuity Act, 1972 (15/26 formula and ₹20L tax exemption check).

**Gratuity Formula:**
```
Gratuity = (Last Salary × 15 × Years of Service) / 26
```
Where:
- Last Salary = Basic + DA (Dearness Allowance)
- 15 = Number of days' salary for each completed year
- 26 = Denominator (24 working days + 2 holidays per month)
- Years of Service = Completed years (minimum 5 years for eligibility)

**Tax Exemption:**
- Maximum exemption: ₹20 Lakh (lifetime limit)
- Gratuity above ₹20 Lakh taxable as income
- Formula applies for public sector, semi-government, and most private employers

**Example:** Employee with ₹30,000 basic + DA, 20 years service:
- Gratuity = (30,000 × 15 × 20) / 26 = ₹3,46,154
- Tax exemption: Full amount (below ₹20 Lakh limit)

**Example:** Employee with ₹80,000 basic + DA, 25 years service:
- Gratuity = (80,000 × 15 × 25) / 26 = ₹11,53,846
- Tax exemption: Only ₹20 Lakh exempt, remaining ₹1.53 Lakh taxable

---

## 9. Bonus (BONUS) - Statutory Bonus Calculator
**Purpose:** Statutory bonus (Code on Wages) and performance bonus payout estimator.

**Statutory Bonus (Payment of Bonus Act):**
```
Minimum Bonus = 8.33% of Salary OR ₹100 (whichever is higher)
Maximum Bonus = 20% of Salary
```

**Where Salary = Basic + DA (up to ₹7,000 for calculation purpose, but revised)**

**Code on Wages Act Updates:**
- Salary ceiling for bonus calculation increased from ₹7,000 to ₹21,000
- Minimum bonus remains 8.33%
- Maximum bonus remains 20%

**Calculation:**
```
Statutory Bonus = Salary × Bonus %
Minimum = Salary × 8.33%
Maximum = Salary × 20%
```

**Performance Bonus (Discretionary):**
- Based on individual/team performance
- Typically 10-25% of salary or fixed amount
- Not mandated by law, company policy dependent

**Example:** Employee with ₹15,000 monthly salary (Basic + DA):
- Statutory minimum bonus: ₹15,000 × 8.33% = ₹1,250/month or ₹15,000/year
- Statutory maximum bonus: ₹15,000 × 20% = ₹3,000/month or ₹36,000/year
- If performance bonus @ 15%: ₹2,250/month or ₹27,000/year