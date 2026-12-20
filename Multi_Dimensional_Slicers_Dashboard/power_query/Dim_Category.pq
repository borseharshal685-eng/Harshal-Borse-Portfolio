let
    // Update FolderPath parameter if loading from external CSV folder
    Source = Csv.Document(File.Contents(FolderPath & "\\Dim_Category.csv"), [Delimiter=",", Encoding=65001, QuoteStyle=QuoteStyle.None]),
    PromotedHeaders = Table.PromoteHeaders(Source, [PromoteAllScalars=true]),
    ChangedTypes = Table.TransformColumnTypes(PromotedHeaders, {{"CategoryKey", Int64.Type}, {"Category", type text}, {"CategorySort", Int64.Type}, {"ThemeColor", type text}, {"PortfolioDisplayPct", Int64.Type}})
in
    ChangedTypes