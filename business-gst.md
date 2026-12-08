# Business & GST Calculators (3 Calculators)

## 1. GST (GST) - Add/Remove GST Calculator
**Purpose:** GST calculator with CGST, SGST, and IGST splits and CBIC rate slabs.

**GST Rate Slabs (CBIC):**
- **Nil rate:** 0% (essential items)
- **Lowest:** 5% (mass those, medicines)
- **Standard:** 12% (capital goods, certain services)
- **Higher:** 18% (electronics, appliances, most services)
- **Highest:** 28% (sin goods, luxury items, sin goods)

**Calculation Formulas:**

**GST Addition (Input: GST Exclusive Amount):**
```
GST Amount = Amount × (GST Rate / 100)
Gross Amount = Amount + GST Amount
```

**For 18% GST (most common):**
```
GST Amount = Amount × 0.18
Gross Amount = Amount × 1.18
```

**GST Removal (Input: GST Inclusive Amount):**
```
GST Amount = Amount × GST Rate / (100 + GST Rate)
Net Amount = Amount - GST Amount
```

**For 18% GST inclusive:**
```
GST Amount = Amount × 0.18 / 1.18 = Amount × 0.1525
Net Amount = Amount × 0.8475
```

**CGST / SGST / IGST Split:**
- **Intra-state transactions (within same state):** CGST + SGST
  - CGST = SGST = GST Amount / 2
  - Example: ₹1,000 @ 18% → ₹180 GST → ₹90 CGST + ₹90 SGST
- **Inter-state transactions (between different states):** IGST only
  - IGST = Total GST Amount
  - Example: ₹1,000 @ 18% → ₹180 IGST

**Example:** ₹50,000 purchase @ 18% GST (inter-state):
- IGST: ₹9,000
- Gross amount: ₹59,000
- Input tax credit available for business

---

## 2. Jewellery Cost (GOLD_JEWELLERY) - Total Jewellery Price Estimator
**Purpose:** Total gold jewellery price estimator factoring gold rate, making charges, wastage, and 3% GST.

**Jewellery Price Components:**
```
Total Price = (Gold Rate × Weight) + Making Charges + Wastage Charges + GST
```

**Component Breakdown:**

1. **Gold Value:** Current gold rate × weight
   - Gold rate: ₹ per gram (22K or 24K)
   - Weight: in grams

2. **Making Charges:** Percentage of gold value or fixed amount
   - Typically 8-15% of gold value (varies by jeweller)
   - Can be fixed ₹ per gram

3. **Wastage Charges:** Percentage of gold value
   - Typically 3-5% of gold value
   - Covers loss during manufacturing

4. **GST:** 3% on (gold value + making charges + wastage)
   - Sometimes calculated on different bases

**Formula:**
```
Taxable Value = (Gold Rate × Weight) + Making Charges + Wastage Charges
GST Amount = Taxable Value × 3%
Total Price = Taxable Value + GST Amount
```

**Example:** 10g 22K gold at ₹5,000/gold gram:
- Gold value: 10 × ₹5,000 = ₹50,000
- Making charges (10%): ₹5,000
- Wastage (5%): ₹2,500
- Taxable value: ₹57,500
- GST 3%: ₹1,725
- **Total price: ₹59,225**

**Effective gold rate:** ₹5,922.50 per gram (including all charges)

---

## 3. Brokerage (STOCK_BROKERAGE) - Equity Brokerage Calculator
**Purpose:** Editable equity Delivery and Intraday brokerage, STT, exchange transaction fees, stamp duty, DP charges, and GST breakdown.

**Delivery Brokerage (Equity Delivery - Buy & Hold):**
```
Brokerage = Trade Value × Brokerage %
Minimum brokerage amount may apply
```

**STT (Securities Transaction Tax):**
- Delivery: 0.1% on sell side (of trade value)
- Intraday: 0.025% on both buy and sell sides

**Exchange Transaction Fees:**
- NSE: ₹10-20 per crore (varies)
- BSE: ₹5-15 per crore (varies)

**Stamp Duty (State Governments):**
- Delivery: 0.015% to 0.25% (varies by state, typically 0.01% to 0.1%)
- Intraday: 0.002% to 0.01%
- Maharashtra: 0.05% on buy side for delivery

**SEBI Charges:**
- Delivery: ₹10 per crore
- Intraday: ₹5 per crore

**GST on Brokerage:**
- Brokerage service tax @ 18% (now included in GST)
- Calculated on brokerage amount

**DP Charges (Depository Participant):**
- Fixed per day/per sell order
- NSE: ₹13.75 per script (approx)
- BSE: ₹10 per script (approx)

**Intraday Example:** ₹1 Lakh intraday trade:
- Brokerage (0.05%): ₹500 (if 0.05% broker)
- STT (0.025% on both sides): ₹250
- Exchange fees: ~₹10
- SEBI charges: ~₹5
- Stamp duty (buy side): ₹10 (Maharashtra 0.01%)
- Brokerage GST (18%): ₹90
- **Total charges:** ~₹870
- **Net P&L impact:** Need stock price to move 0.87% just to break even

**Delivery Example:** ₹1 Lakh delivery purchase:
- Brokerage (0.5%): ₹500
- STT (0.1% on sell): ₹100 (charged at sale)
- Exchange fees: ~₹10
- SEBI charges: ~₹10
- Stamp duty (buy side): ₹10 (0.01%)
- Brokerage GST (18%): ₹90
- **Total charges:** ~₹620
- **Break-even:** Stock must rise 0.62% + any fees