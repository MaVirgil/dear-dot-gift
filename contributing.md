## Error shapes
The backend should always return errors in the following shape:
```JSON
{
  "error": // error code in snake_case
  "description": // human-readable explanation of the error
  "fields": // [optional] in case that the error is some type of validation error
}
```