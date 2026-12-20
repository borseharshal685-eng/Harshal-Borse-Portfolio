let
    // Update FolderPath parameter if loading from external CSV folder
    Source = Csv.Document(File.Contents(FolderPath & "\\Dim_Product.csv"), [Delimiter=",", Encoding=65001, QuoteStyle=QuoteStyle.None]),
    PromotedHeaders = Table.PromoteHeaders(Source, [PromoteAllScalars=true]),
    ChangedTypes = Table.TransformColumnTypes(PromotedHeaders, {{"ProductKey", Int64.Type}, {"SKU", type text}, {"Item Name", type text}, {"CategoryKey", Int64.Type}, {"Category", type text}, {"UnitPrice", Int64.Type}, {"CustomerRating", type number}, {"IsFeaturedSKU", Int64.Type}})
in
    ChangedTypes