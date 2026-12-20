let
    // Update FolderPath parameter if loading from external CSV folder
    Source = Csv.Document(File.Contents(FolderPath & "\\Fact_Retail_Sales.csv"), [Delimiter=",", Encoding=65001, QuoteStyle=QuoteStyle.None]),
    PromotedHeaders = Table.PromoteHeaders(Source, [PromoteAllScalars=true]),
    ChangedTypes = Table.TransformColumnTypes(PromotedHeaders, {{"RecordID", Int64.Type}, {"DateKey", Int64.Type}, {"ProductKey", Int64.Type}, {"CategoryKey", Int64.Type}, {"RegionKey", Int64.Type}, {"Revenue", Int64.Type}, {"TargetRevenue", Int64.Type}, {"Orders", Int64.Type}, {"UnitsSold", Int64.Type}, {"PriorPeriodRevenue", Int64.Type}, {"PriorYearRevenue", Int64.Type}})
in
    ChangedTypes