# DAX Measures Documentation — Multi-Dimensional Slicers Dashboard

This document catalogs all **31 DAX measures** defined in the dedicated **`_Measures`** table of the Power BI project (`Multi_Dimensional_Slicers_Dashboard`). Every measure dynamically responds to the three Multi-Dimensional Slicers (**`Period`**, **`Category`**, and **`Region`**) as well as visual cross-filtering and cross-highlighting across the canvas.

---

## 1. Core KPIs (`Display Folder: 01. Core KPIs`)

These measures power the four primary KPI cards at the top of the Retail Analytics Command Center and the series in **Monthly Revenue vs. Target**.

| Measure Name | Format String | Default Value (All Time / All) | Q4 (Oct - Dec) Value | Q4 + Electronics + North Value |
| :--- | :--- | :---: | :---: | :---: |
| **`Total Revenue`** | `\$#,0;(\$#,0);\$0` | **`$722,700`** | **`$244,600`** | **`$28,167`** *(exact relational slice)* |
| **`Actual`** | `\$#,0;(\$#,0);\$0` | **`$722,700`** | **`$244,600`** | **`$28,167`** |
| **`Total Orders`** | `#,0` | **`6,302`** | **`2,140`** | **`246`** |
| **`Avg Order Value`** | `\$#,0;(\$#,0);\$0` | **`$115`** | **`$114`** | **`$115`** |
| **`Total Target`** | `\$#,0;(\$#,0);\$0` | **`$656,000`** | **`$220,000`** | **`$25,332`** |
| **`Target`** | `\$#,0;(\$#,0);\$0` | **`$656,000`** | **`$220,000`** | **`$25,332`** |
| **`Target Attainment`** | `0.0%` | **`110.2%`** | **`111.2%`** | **`111.2%`** |
| **`Units`** | `#,0` | **`10,458`** *(Top 5 = 4,780)* | **`3,539`** | **`453`** |

### Core KPI DAX Definitions

```dax
Total Revenue =
    COALESCE ( SUM ( Fact_Retail_Sales[Revenue] ), 0 )

Actual =
    [Total Revenue]

Total Orders =
    COALESCE ( SUM ( Fact_Retail_Sales[Orders] ), 0 )

Avg Order Value =
    DIVIDE ( [Total Revenue], [Total Orders], 0 )

Total Target =
    COALESCE ( SUM ( Fact_Retail_Sales[TargetRevenue] ), 0 )

Target =
    [Total Target]

Target Attainment =
    DIVIDE ( [Total Revenue], [Total Target], 0 )

Units =
    SUM ( Fact_Retail_Sales[UnitsSold] )
```

---

## 2. Variance & Growth (`Display Folder: 02. Variance & Growth`)

These measures compute sequential period-over-period growth (`+12.4% vs Prev Period`), revenue variance against target quota, and regional year-over-year momentum (`+14.2%` North, `+11.8%` West, `+9.4%` South, `+6.1%` East).

```dax
Prior Period Revenue =
    SUM ( Fact_Retail_Sales[PriorPeriodRevenue] )

Revenue vs Prev Period % =
    DIVIDE ( [Total Revenue] - [Prior Period Revenue], [Prior Period Revenue], 0 )

Revenue Variance to Target =
    [Total Revenue] - [Total Target]

Prior Year Revenue =
    SUM ( Fact_Retail_Sales[PriorYearRevenue] )

Regional YoY Growth % =
    DIVIDE ( [Total Revenue] - [Prior Year Revenue], [Prior Year Revenue], 0 )
```

---

## 3. Shares & Rankings (`Display Folder: 03. Shares & Rankings`)

These measures drive the **Category Distribution** horizontal bar chart and the **Top-Performing Product Line Items** table (`Rank`, `Revenue`, `Rating`).

### `Category Share %`
Computes each category's percentage contribution to total revenue within the selected `Period` and `Region`. Using `ALL ( Dim_Category )` in the denominator keeps category contribution meaningful even when a user highlights or slices a single category:

```dax
Category Share % =
    VAR CatRev = SUM ( Fact_Retail_Sales[Revenue] )
    VAR TotalAcrossCats =
        CALCULATE (
            SUM ( Fact_Retail_Sales[Revenue] ),
            ALL ( Dim_Category )
        )
    RETURN
        DIVIDE ( CatRev, TotalAcrossCats, 0 )
```

> **Note on Portfolio Rounding:** In `src/data/portfolioData.ts`, the hardcoded static percentages (`37%`, `22%`, `19%`, `13%`, `9%`) were manually rounded to sum to `100%`, whereas `Books & Media` exact dollar revenue (`$58,100 / $722,700`) is `8.04%` (`8%` when formatted as `0%`). Power BI computes the true mathematical percentage from the underlying `$58,100` revenue.

### Dynamic Product Ranking (`Product Rank Number`, `Rank`, `Product Revenue`, `Rating`)
Ranks products dynamically by `[Product Revenue]` across active slicers (`Period`, `Category`, `Region`) using dense ranking:

```dax
Product Revenue =
    SUM ( Fact_Retail_Sales[Revenue] )

Product Rank Number =
    IF (
        NOT ISBLANK ( [Product Revenue] ) && [Product Revenue] > 0,
        RANKX (
            ALLSELECTED (
                Dim_Product[ProductKey],
                Dim_Product[Item Name],
                Dim_Product[Category],
                Dim_Product[CustomerRating]
            ),
            [Product Revenue],
            ,
            DESC,
            DENSE
        )
    )

Rank =
    VAR r = [Product Rank Number]
    RETURN
        IF ( NOT ISBLANK ( r ), "#" & FORMAT ( r, "0" ) )

Rating =
    VAR r = AVERAGE ( Dim_Product[CustomerRating] )
    RETURN
        IF (
            NOT ISBLANK ( r ) && [Product Revenue] > 0,
            UNICHAR ( 9733 ) & " " & FORMAT ( r, "0.0" )
        )
```

---

## 4. Dynamic UI Callouts (`Display Folder: 04. Dynamic UI Callouts`)

These measures reproduce the dynamic sub-labels inside the KPI summary cards and the top-right badge (`5 High Velocity SKUs`) on the product table:

```dax
Revenue Growth Callout =
    VAR g = [Revenue vs Prev Period %]
    RETURN
        IF (
            g >= 0,
            UNICHAR ( 8599 ) & " " & FORMAT ( g, "+0.0%;-0.0%;0.0%" ) & " vs Prev Period",
            UNICHAR ( 8600 ) & " " & FORMAT ( g, "+0.0%;-0.0%;0.0%" ) & " vs Prev Period"
        )

Orders Callout =
    "Completed Deliveries"

AOV Callout =
    "Per checkout transaction"

Target Callout =
    "Target: " & FORMAT ( [Total Target], "$#,0" )

High Velocity SKU Badge =
    VAR ActiveProducts =
        COUNTROWS (
            FILTER ( VALUES ( Dim_Product[ProductKey] ), [Product Revenue] > 0 )
        )
    VAR ShownCount = MIN ( 5, COALESCE ( ActiveProducts, 0 ) )
    RETURN
        FORMAT ( ShownCount, "0" ) & " High Velocity SKUs"
```

---

## 5. Regional Momentum 2×2 Grid Measures (`Display Folder: 05. Regional Momentum Cards`)

Power the 2×2 **REGIONAL MOMENTUM** panel (`North`, `West`, `South`, `East`). Because each measure uses `KEEPFILTERS ( Dim_Region[Region] = "<Region>" )`, selecting `Period = Q4 (Oct - Dec)` or `Category = Electronics` dynamically updates all 4 regional momentum cards, and selecting `Region = North` isolates North while zeroing out filtered-out regions:

```dax
North Sales ($k) =
    VAR Rev = CALCULATE ( SUM ( Fact_Retail_Sales[Revenue] ), KEEPFILTERS ( Dim_Region[Region] = "North" ) )
    RETURN "$" & FORMAT ( ROUND ( DIVIDE ( COALESCE ( Rev, 0 ), 1000, 0 ), 0 ), "#,0" ) & "k"

North Momentum % =
    VAR Rev = CALCULATE ( SUM ( Fact_Retail_Sales[Revenue] ), KEEPFILTERS ( Dim_Region[Region] = "North" ) )
    VAR PY  = CALCULATE ( SUM ( Fact_Retail_Sales[PriorYearRevenue] ), KEEPFILTERS ( Dim_Region[Region] = "North" ) )
    VAR Gr  = DIVIDE ( Rev - PY, PY, 0 )
    RETURN IF ( COALESCE ( Rev, 0 ) = 0, "Filtered Out", FORMAT ( Gr, "+0.0%;-0.0%;0.0%" ) )
```
*(Identical pairs are defined for `West`, `South`, and `East` — see [`dax/All_Measures.dax`](./dax/All_Measures.dax) for the complete ready-to-run DAX script.)*
