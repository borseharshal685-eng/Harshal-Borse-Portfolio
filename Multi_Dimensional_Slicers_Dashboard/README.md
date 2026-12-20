# Multi-Dimensional Slicers Dashboard — Microsoft Power BI Desktop Project

An exact Microsoft Power BI Desktop recreation of the **"Multi-Dimensional Slicers" (`Retail Analytics Command Center`)** dashboard from Harshal Borse's portfolio (`http://localhost:3000/#dashboard`), engineered with a complete **Star-Schema Data Model**, **31 DAX Measures**, **Interactive Multi-Dimensional Slicers**, **Cross-Filtering**, and the custom **Command Center Dark Theme**.

---

## 1. Project Folder Structure

```text
Multi_Dimensional_Slicers_Dashboard/
├── Multi_Dimensional_Slicers_Dashboard.pbit      # Official Power BI Template (double-click to open in Power BI Desktop, then Ctrl+S -> .pbix)
├── Multi_Dimensional_Slicers_Dashboard.pbip      # Official Power BI Desktop Project file (opens directly in Power BI Desktop)
├── Multi_Dimensional_Slicers_Dashboard.Report/   # PBIP Report definition, 1440x1060 layout (31 visuals), and embedded themes
├── Multi_Dimensional_Slicers_Dashboard.SemanticModel/ # PBIP Tabular model (model.bim, relationships, M queries, 31 DAX measures)
├── dataset/                                      # Star-Schema CSV datasets & verbatim portfolio JSON
│   ├── Fact_Retail_Sales.csv                     # 912 granular monthly-product-region sales & target rows
│   ├── Dim_Date.csv                              # 12 monthly FY 2026 periods (Jan–Dec, Q1–Q4)
│   ├── Dim_Category.csv                          # 5 product categories & theme hex colors
│   ├── Dim_Region.csv                            # 4 geographic territories (North, West, South, East)
│   ├── Dim_Product.csv                           # 19 SKUs (5 featured High-Velocity SKUs + 14 catalog SKUs)
│   └── Original_Portfolio_Summary_Data.json      # Verbatim source data extracted from src/data/portfolioData.ts
├── dax/
│   └── All_Measures.dax                          # Ready-to-copy script of all 31 DAX measures
├── power_query/                                  # Standalone Power Query (.pq) scripts for external CSV ETL
│   ├── Fact_Retail_Sales.pq
│   ├── Dim_Date.pq
│   ├── Dim_Category.pq
│   ├── Dim_Region.pq
│   └── Dim_Product.pq
├── theme/
│   └── CommandCenter_Dark_Theme.json             # Custom Power BI Dark Theme (#0B1020, #38BDF8, #818CF8, #22C55E, #F59E0B)
├── screenshots/                                  # Reference & verification screenshots
├── DAX_MEASURES.md                               # Full DAX formula & behavior documentation
├── DATA_MODEL.md                                 # Star-Schema architecture, relationships & data provenance
└── README.md                                     # Instructions to open, run, and demonstrate in interviews
```

---

## 2. How to Open & Run in Microsoft Power BI Desktop

All five Star-Schema tables are **self-contained inside the Power Query M partitions** (compressed embedded rows), so the project opens **immediately on any computer with zero broken file paths or parameter prompts**.

### Option A — Open the `.pbit` Template & Save `.pbix` in 1 Click (Recommended — Universal)
> **Why `.pbit` & `.pbip`?** Power BI's binary `.pbix` file embeds a proprietary VertiPaq memory dump (`DataModel` + `SecurityBindings`) that can only be finalized by an interactive Power BI Desktop GUI window. Both **`Multi_Dimensional_Slicers_Dashboard.pbit`** and **`Multi_Dimensional_Slicers_Dashboard.pbip`** were compiled and schema-validated directly against **Microsoft Power BI Desktop's official `Microsoft.PowerBI.Packaging.dll` & `Microsoft.PowerBI.Tabular.dll` engines (0 errors)** so everything—visuals, theme, relationships, embedded data, and 31 DAX measures—loads automatically with **zero manual building**.

1. Double-click **`Multi_Dimensional_Slicers_Dashboard.pbit`** (or open Power BI Desktop → **File → Import → Power BI template**).
2. Power BI Desktop automatically loads all 6 tables (`_Measures`, `Dim_Date`, `Dim_Category`, `Dim_Region`, `Dim_Product`, `Fact_Retail_Sales`), builds the VertiPaq in-memory model, evaluates all 31 DAX measures, and renders the complete **Multi-Dimensional Slicers** dashboard.
3. Press **`Ctrl + S`** (or **File → Save As**) and save as **`Multi_Dimensional_Slicers_Dashboard.pbix`** in this folder for instant single-click opening during interviews!

### Option B — Open the Power BI Project (`.pbip`)
1. Launch **Microsoft Power BI Desktop**.
2. Click **File → Open report → Browse reports**.
3. Change the file type dropdown (bottom-right) to **`Power BI project files (*.pbip)`** and select **`Multi_Dimensional_Slicers_Dashboard.pbip`**.
4. Once loaded, you can also export a standalone `.pbix` anytime via **File → Save As → Power BI file (`*.pbix`)**.

---

## 3. Dashboard Features & Interview Walkthrough Guide

### A. Multi-Dimensional Slicers & Reset Action
- **`Period:` Dropdown Slicer** (`Dim_Date[Period]`): Slice between *(Select all / All Time)*, `Q1 (Jan - Mar)`, `Q2 (Apr - Jun)`, `Q3 (Jul - Sep)`, and `Q4 (Oct - Dec)`.
- **`Category:` Dropdown Slicer** (`Dim_Category[Category]`): Slice across `Electronics`, `Home & Kitchen`, `Apparel`, `Health & Beauty`, and `Books & Media`.
- **`Region:` Dropdown Slicer** (`Dim_Region[Region]`): Slice across `North`, `West`, `South`, and `East`.
- **`↺ Reset` Button**: Native Power BI **`Clear all slicers`** action button.
  - *Tip in Power BI Desktop:* Hold **`Ctrl + Click`** on **`↺ Reset`** in Desktop authoring mode (or single-click after publishing) to reset all three slicers to `All Time / All Categories / All Regions`.

### B. 4 Primary KPI Summary Cards
| KPI Card | Default Value | Dynamic Sub-Callout | Slicer Test (`Period = Q4 (Oct - Dec)`) |
| :--- | :---: | :--- | :---: |
| **TOTAL REVENUE** | **`$722,700`** | `↗ +12.4% vs Prev Period` | **`$244,600`** |
| **TOTAL ORDERS** | **`6,302`** | `Completed Deliveries` | **`2,140`** |
| **AVG ORDER VALUE** | **`$115`** | `Per checkout transaction` | **`$114`** |
| **TARGET ATTAINMENT** | **`110.2%`** | `Target: $656,000` | **`111.2%`** (`Target: $220,000`) |

### C. Charts, Regional Momentum & Top-Performing SKUs
1. **Monthly Revenue vs. Target** (*Line and Clustered Column Combo Chart*):
   - Sky-cyan (`#38BDF8`) columns plot **`Actual`** monthly revenue (`Jan`–`Dec` sorted chronologically via `MonthNumber`).
   - Indigo (`#818CF8`) dotted line plots monthly **`Target`** quota.
   - Clicking any month column cross-filters all KPI cards, Category Distribution, Regional Momentum, and Top Products.
2. **Category Distribution** (*Clustered Horizontal Bar Chart*):
   - Displays revenue percentage contribution (`Electronics` `37%`, `Home & Kitchen` `22%`, `Apparel` `19%`, `Health & Beauty` `13%`, `Books & Media` `8%`).
   - Clicking any category bar cross-filters the entire dashboard.
3. **Regional Momentum** (*2×2 Dynamic Territory Grid*):
   - Displays `North` (`$226k`, `+14.2%`), `West` (`$204k`, `+11.8%`), `South` (`$182k`, `+9.4%`), and `East` (`$111k`, `+6.1%`), dynamically recalculating under `Period`, `Category`, and `Region` filters.
4. **Top-Performing Product Line Items** (*Dynamic Top-5 Ranked Table*):
   - Displays **`Rank`** (`#1`–`#5`), **`Item Name`**, **`Category`**, **`Units`**, **`Revenue`**, and **`Rating`** (`★ 4.8`), plus the dynamic **`5 High Velocity SKUs`** counter badge.
   - Unlike the static React table in the web demo, selecting any `Category` (e.g., `Books & Media` or `Apparel`), `Period`, or `Region` dynamically re-ranks `#1..#5` using `RANKX` + `Top N` filtering!

---

## 4. Transparency Note on Sample Data

In accordance with analytical integrity best practices:
- The original portfolio dashboard (`src/data/portfolioData.ts`) explicitly states: **`"Illustrative Demo Data — Not Real Business Data"`**.
- [`dataset/Original_Portfolio_Summary_Data.json`](./dataset/Original_Portfolio_Summary_Data.json) preserves the exact original summary arrays from the React codebase.
- [`dataset/Fact_Retail_Sales.csv`](./dataset/Fact_Retail_Sales.csv) and the `Dim_*.csv` tables are a mathematically balanced Star-Schema disaggregation created solely so Power BI Desktop can demonstrate true relational `1:*` multi-dimensional slicing across all visuals while reproducing 100% of the portfolio's default totals. See [`DATA_MODEL.md`](./DATA_MODEL.md) for full details.
