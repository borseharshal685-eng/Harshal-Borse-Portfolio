let
    // Update FolderPath parameter if loading from external CSV folder
    Source = Csv.Document(File.Contents(FolderPath & "\\Dim_Region.csv"), [Delimiter=",", Encoding=65001, QuoteStyle=QuoteStyle.None]),
    PromotedHeaders = Table.PromoteHeaders(Source, [PromoteAllScalars=true]),
    ChangedTypes = Table.TransformColumnTypes(PromotedHeaders, {{"RegionKey", Int64.Type}, {"Region", type text}, {"RegionSort", Int64.Type}, {"PortfolioShareLabel", type text}})
in
    ChangedTypes