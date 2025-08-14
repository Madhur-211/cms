// create-shadow-user.dto.ts
export class CreateShadowUserDto {
  id: number;
  name: string;
  email: string;
  schema_name: string;
  password: string;
  created_at: Date;
  updated_at: Date;
}
