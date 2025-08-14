export class SignupDto {
  name: string;        // ✅ change from `username` to `name`
  email: string;
  password: string;
  schema_name: string; // ✅ change from `schema` to `schema_name`
}
