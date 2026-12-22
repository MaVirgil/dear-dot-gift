export function mapErrors(error) {
  let errorMessages = [];
  switch (error.error) {
    case 'too_many_requests': {
      errorMessages = ['Too many requests. Wait a while before trying again'];
      break;
    }
    case 'invalid_credentials': {
      errorMessages = [error.description];
      break;
    }
    case 'email_taken': {
      errorMessages = [error.description];
      break;
    }
    case 'validation_failed': {
      errorMessages = Object.entries(error.fields).map(
        ([key, value]) => `${key} ${value}`,
      );
      break;
    }
    case 'invalid_reference':
    case 'not_found': {
      errorMessages = ['That resource was not found. It might have been deleted'];
      break;
    }
    case 'network_error': {
      errorMessages = [
        "Couldn't contact server. Please check your connection or try again later",
      ];
      break;
    }
    default: {
      errorMessages = ['Something went wrong, please try again later'];
      break;
    }
  }

  return errorMessages;
}