export class User {
  id: number;
  firstname: string;
  lastname: string;
  field: string;
  position: string;

  constructor (user?: any) {
    this.id = user?.id,
    this.firstname = user?.firstname,
    this.lastname = user?.lastname,
    this.field = user?.field,
    this.position = user?.position
  }
}
