import {
  Column,
  DataType,
  HasMany,
  Model,
  PrimaryKey,
  Table,
} from 'sequelize-typescript';
import { v4 as uuidv4 } from 'uuid';
import { ConsumerCustomFieldValue } from './consumer-custom-field-value.model';

@Table({ tableName: 'custom_fields', timestamps: false })
export class CustomField extends Model<CustomField> {
  @PrimaryKey
  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
  })
  declare id: string;

  @Column
  name: string;

  @Column
  field_type: string;

  @Column
  is_required: boolean;

  @Column({ defaultValue: true })
  is_active: boolean;

  @Column({ allowNull: true })
  default_value: string;

  @Column({ allowNull: true })
  description: string;

  @Column({ type: DataType.JSONB, allowNull: true })
  dropdown: any;

  @HasMany(() => ConsumerCustomFieldValue)
  fieldValues: ConsumerCustomFieldValue[];
}
