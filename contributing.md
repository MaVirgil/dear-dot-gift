## Backend

### Layers
The backend is written with a router -> service -> repository layering. All network logic must be in the router level, and all database/persistence logic must be defined in the repository layer. Function calls always flow down from the router layer, never up from the repository layer.

### Validation
The backend uses [Zod](https://zod.dev/) to validate request-data as well as data being written into the database. All schema-validation of user-input takes place in middleware defined in [``./routers/middleware``](./backend/routers/middleware/), and never in route-handlers or service functions.

### Errors
The backend should always return errors in the following shape:
```JSON
{
  "error": // error code in snake_case
  "description": // human-readable explanation of the error
  "details": // [optional] array that contains one or more details about the error
  "fields": // [optional] in case that the error concerns one or more expected fields for the particular resource
}
```

and using the errors defined in [``./lib/errors.js``](./backend/lib/errors.js)