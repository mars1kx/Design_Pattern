export class ParseException extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ParseException';
    Object.setPrototypeOf(this, ParseException.prototype);
  }
}
