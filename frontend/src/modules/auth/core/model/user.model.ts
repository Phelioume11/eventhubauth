export namespace UserModel {
  export type Role = "participant" | "organizer";

  export type User = {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    role: Role;
    phone?: string;
    city?: string;
  };

  export type RegisterData = {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    role: Role;
  };

  export type ProfileData = {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    city: string;
  };
}
