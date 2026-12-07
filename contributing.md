## Error shapes
The backend should always return errors in the following shape:
```JSON
{
  "error": // error code in snake_case
  "description": // human-readable explanation of the error
  "details": // [optional] array that contains one or more details about the error
  "fields": // [optional] in case that the error concerns one or more expected fields for the particular resource
}
```