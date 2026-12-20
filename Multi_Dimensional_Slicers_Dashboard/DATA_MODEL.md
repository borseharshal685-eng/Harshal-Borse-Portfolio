# Data Model Documentation — Multi-Dimensional Slicers Dashboard

## 1. Data Provenance & Transparency Notice

> **Important Disclosure (Illustrative Sample Data):**
> In the portfolio website (`src/data/portfolioData.ts` → `PORTFOLIO_DATA.sampleDashboard`), the original dashboard explicitly carries the notice:
> **`"Simulation Notice: Illustrative Demo Data — Not Real Business Data"`**.
>
> Furthermore, the React component (`src/components/InteractiveDashboard.tsx`) stored four disconnected summary arrays (`monthlyData` [12 rows], `categoryData` [5 rows], `regionalData` [4 rows], `topProducts` [5 rows]) and simulated multi-slicer filtering in JavaScript by multiplying monthly totals by static category/region share percentages—leaving the Category, Regional Momentum, and Top Products panels static when sliced.
>
> To build a **genuine, fully relational Power BI Star Schema** where **every visual, KPI card, regional card, category bar, and Top-5 SKU table dynamically cross-filters**, we:
> 1. Extracted the verbatim original portfolio summary arrays into [`dataset/Original_Portfolio_Summary_Data.json`](./dataset/Original_Portfolio_Summary_Data.json).
> 2. Created a mathematically balanced Star-Schema dataset (`Fact_Retail_Sales.csv` + 4 dimension CSVs in [`dataset/`](./dataset/)) via integer marginal raking so that **every single unfiltered KPI, Monthly total, Category total, Regional total, YoY growth %, and Top-5 SKU quantity & dollar total matches the portfolio website 100% to the exact integer dollar and unit**, while providing real cell-level granularity (`12 Months × 19 SKUs × 4 Regions = 912 fact rows`) for true relational slicing.

---

## 2. Star-Schema Architecture

```
                  +------------------+
                  |     Dim_Date     |
                  |------------------|
                  | PK DateKey       | (1)
                  |    Date          |---+
                  |    Year          |   |
                  |    MonthNumber   |   |
                  |    Month         |   |      +-----------------------+
                  |    Quarter       |   |      |   Fact_Retail_Sales   |
                  |    Period        |   |      |-----------------------|
                  +------------------+   +----->| FK DateKey            | (*)
                                         +----->| FK CategoryKey        | (*)
                  +------------------+   |  +-->| FK RegionKey          | (*)
                  |   Dim_Category   |   |  | ->| FK ProductKey         | (*)
                  |------------------|   |  | | |    Revenue            |
                  | PK CategoryKey   |---+  | | |    TargetRevenue      |
                  |    Category      | (1)  | | |    Orders             |
                  |    CategorySort  |      | | |    UnitsSold          |
                  |    ThemeColor    |      | | |    PriorPeriodRevenue |
                  +------------------+      | | |    PriorYearRevenue   |
                                            | | +-----------------------+
                  +------------------+      | |
                  |    Dim_Region    |      | |
                  |------------------|      | |
                  | PK RegionKey     |------+ |
                  |    Region        | (1)    |
                  |    RegionSort    |        |
                  +------------------+        |
                                              |
                  +------------------+        |
                  |   Dim_Product    |        |
                  |------------------|        |
                  | PK ProductKey    |--------+
                  |    SKU           | (1)
                  |    Item Name     |
                  |    CategoryKey   |          +-----------------------+
                  |    Category      |          |       _Measures       |
                  |    UnitPrice     |          |-----------------------|
                  |    CustomerRating|          | 31 Organized Measures |
                  +------------------+          +-----------------------+
```

---

## 3. Table Relationships

All relationships follow Power BI Star-Schema best practices: **One-to-Many (`1:*`)**, **Single-Direction (`oneDirection`)** cross-filtering from Dimensions to `Fact_Retail_Sales`, with active integer surrogate keys.

| Relationship Name | From Table (Many `*`) | From Column | To Table (One `1`) | To Column | Cardinality | Cross-Filter Direction | Active |
| :--- | :--- | :--- | :--- | :--- | :---: | :---: | :---: |
| `rel_Fact_DimDate` | `Fact_Retail_Sales` | `DateKey` | `Dim_Date` | `DateKey` | `*:1` | Single (`Dim → Fact`) | Yes |
| `rel_Fact_DimCategory` | `Fact_Retail_Sales` | `CategoryKey` | `Dim_Category` | `CategoryKey` | `*:1` | Single (`Dim → Fact`) | Yes |
| `rel_Fact_DimRegion` | `Fact_Retail_Sales` | `RegionKey` | `Dim_Region` | `RegionKey` | `*:1` | Single (`Dim → Fact`) | Yes |
| `rel_Fact_DimProduct` | `Fact_Retail_Sales` | `ProductKey` | `Dim_Product` | `ProductKey` | `*:1` | Single (`Dim → Fact`) | Yes |

---

## 4. Table & Column Dictionary

### 4.1 `Dim_Date` (`dataset/Dim_Date.csv` — 12 rows, monthly grain FY 2026)
- **`DateKey`** (`Int64`, Hidden PK): `202601`–`202612`.
- **`Date`** (`DateTime`, Key): `2026-01-01`–`2026-12-01`.
- **`Year`** (`Int64`): `2026`.
- **`MonthNumber`** (`Int64`, Hidden): `1`–`12` (sort column for `Month`).
- **`Month`** (`Text`, `SortByColumn = MonthNumber`): `Jan`–`Dec` (X-axis of *Monthly Revenue vs. Target*).
- **`Quarter`** (`Text`, `SortByColumn = QuarterSort`): `Q1`–`Q4`.
- **`Period`** (`Text`, `SortByColumn = QuarterSort`): `Q1 (Jan - Mar)`, `Q2 (Apr - Jun)`, `Q3 (Jul - Sep)`, `Q4 (Oct - Dec)` — bound to the **Period** dropdown slicer.
- **`QuarterSort`** (`Int64`, Hidden): `1`–`4`.

### 4.2 `Dim_Category` (`dataset/Dim_Category.csv` — 5 rows)
- **`CategoryKey`** (`Int64`, Hidden PK): `1`–`5`.
- **`Category`** (`Text`, `SortByColumn = CategorySort`): `Electronics`, `Home & Kitchen`, `Apparel`, `Health & Beauty`, `Books & Media` — bound to the **Category** dropdown slicer and **Category Distribution** bar chart.
- **`CategorySort`** (`Int64`, Hidden): `1`–`5` (default revenue order).
- **`ThemeColor`** (`Text`, Hidden): `#38BDF8`, `#818CF8`, `#22C55E`, `#F59E0B`, `#EC4899`.

### 4.3 `Dim_Region` (`dataset/Dim_Region.csv` — 4 rows)
- **`RegionKey`** (`Int64`, Hidden PK): `1`–`4`.
- **`Region`** (`Text`, `SortByColumn = RegionSort`): `North`, `West`, `South`, `East` — bound to the **Region** dropdown slicer and **Regional Momentum** panel.
- **`RegionSort`** (`Int64`, Hidden): `1`–`4`.

### 4.4 `Dim_Product` (`dataset/Dim_Product.csv` — 19 rows)
Contains the **5 exact Featured High-Velocity SKUs** displayed in the portfolio (`#1`–`#5`, revenues `$85,200` down to `$38,500`) plus **14 supporting catalog SKUs** across all 5 categories (`<= $32,200` each) so category revenues sum to `$722,700` and slicing any individual category (such as `Books & Media`) dynamically displays and ranks that category's top SKUs.
- **`ProductKey`** (`Int64`, Hidden PK): `101`–`502`.
- **`SKU`** (`Text`): Product SKU identifier (`SKU-EL-101`, etc.).
- **`Item Name`** (`Text`): Product name displayed in *Top-Performing Product Line Items*.
- **`CategoryKey`** (`Int64`, Hidden) & **`Category`** (`Text`): Product category.
- **`UnitPrice`** (`Int64`, Currency): Retail price per unit.
- **`CustomerRating`** (`Double`): Star rating (`4.5`–`4.9`).

### 4.5 `Fact_Retail_Sales` (`dataset/Fact_Retail_Sales.csv` — 912 rows)
- **`RecordID`** (`Int64`, Hidden): Row identifier `1`–`912`.
- **`DateKey`**, **`ProductKey`**, **`CategoryKey`**, **`RegionKey`** (`Int64`, Hidden FKs).
- **`Revenue`** (`Int64`): Actual sales revenue (sums to **`$722,700`**).
- **`TargetRevenue`** (`Int64`): Quota / target revenue (sums to **`$656,000`**).
- **`Orders`** (`Int64`): Completed order deliveries (sums to **`6,302`**).
- **`UnitsSold`** (`Int64`): Item units sold (matches exact `1,420`, `530`, `980`, `750`, `1,100` for Top 5 SKUs).
- **`PriorPeriodRevenue`** (`Int64`, Hidden): Sequential benchmark (sums to **`$642,972`**, yielding **`+12.4% vs Prev Period`**).
- **`PriorYearRevenue`** (`Int64`, Hidden): YoY regional benchmark yielding **`+14.2%`** (North), **`+11.8%`** (West), **`+9.4%`** (South), and **`+6.1%`** (East).

---

## 5. Exact Reconciliation Summary (Portfolio vs. Power BI Model)

| Metric / Dimension Slice | Portfolio Website (`portfolioData.ts`) | Power BI Star Schema (`Fact_Retail_Sales`) | Match |
| :--- | :---: | :---: | :---: |
| **Total Revenue (All Time)** | `$722,700` | `$722,700` | **100% Exact** |
| **Total Orders (All Time)** | `6,302` | `6,302` | **100% Exact** |
| **Avg Order Value (All Time)** | `$115` | `$115` (`$114.68`) | **100% Exact** |
| **Total Target (All Time)** | `$656,000` | `$656,000` | **100% Exact** |
| **Target Attainment (All Time)** | `110.2%` | `110.2%` | **100% Exact** |
| **Growth vs Prev Period** | `+12.4%` | `+12.4%` | **100% Exact** |
| **Q4 Filtered Revenue / Orders / Target** | `$244,600` / `2,140` / `$220,000` | `$244,600` / `2,140` / `$220,000` | **100% Exact** |
| **5 Category Totals** | `$268.4k, $162.1k, $137.8k, $96.3k, $58.1k` | `$268,400, $162,100, $137,800, $96,300, $58,100` | **100% Exact** |
| **4 Regional Totals & YoY Growth** | `$225.6k (+14.2%), $204.3k (+11.8%), $181.9k (+9.4%), $110.9k (+6.1%)` | `$225,600 (+14.2%), $204,300 (+11.8%), $181,900 (+9.4%), $110,900 (+6.1%)` | **100% Exact** |
| **Top 5 SKUs (Units, Revenue, Rating)** | `#1..#5` (`$85.2k, $68.9k, $58.8k, $45.0k, $38.5k`) | `#1..#5` (`$85,200, $68,900, $58,800, $45,000, $38,500`) | **100% Exact** |
