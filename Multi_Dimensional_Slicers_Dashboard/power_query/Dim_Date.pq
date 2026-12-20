let
    // Update FolderPath parameter if loading from external CSV folder
    Source = Csv.Document(File.Contents(FolderPath & "\\Dim_Date.csv"), [Delimiter=",", Encoding=65001, QuoteStyle=QuoteStyle.None]),
    PromotedHeaders = Table.PromoteHeaders(Source, [PromoteAllScalars=true]),
    ChangedTypes = Table.TransformColumnTypes(PromotedHeaders, {{"DateKey", Int64.Type}, {"Date", type date}, {"Year", Int64.Type}, {"MonthNumber", Int64.Type}, {"Month", type text}, {"Quarter", type text}, {"Period", type text}, {"QuarterSort", Int64.Type}})
in
    ChangedTypes