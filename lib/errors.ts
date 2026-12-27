/** The signed-in person may not do this. Pages turn it into a 403 response. */
export class AccessError extends Error {
  constructor(message = "Your role does not allow this in the project.") {
    super(message);
  }
}

/** The request was understood but cannot be carried out. The message is shown to staff. */
export class RequestError extends Error {}
