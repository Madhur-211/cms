import { Column, DataType, HasMany, Model, Table } from 'sequelize-typescript';
import { Consumer } from './consumer.model';
import { ConsumerCustomFieldValue } from './consumer-custom-field-value.model';

@Table({ tableName: 'users', schema: '', timestamps: true, underscored: true })
export class User extends Model<User> {
  @Column({
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  declare id: number;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  name: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
    unique: true,
  })
  email: string;

  @Column({ allowNull: false })
  password: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
    field: 'schema_name',
  })
  schema_name: string;

  @HasMany(() => Consumer, 'created_by')
  createdConsumers: Consumer[];

  @HasMany(() => Consumer, 'updated_by')
  updatedConsumers: Consumer[];

  @HasMany(() => ConsumerCustomFieldValue, 'created_by')
  customFieldValuesCreated: ConsumerCustomFieldValue[];

  @HasMany(() => ConsumerCustomFieldValue, 'updated_by')
  customFieldValuesUpdated: ConsumerCustomFieldValue[];
}
