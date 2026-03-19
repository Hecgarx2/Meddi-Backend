import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type TaskDocument = HydratedDocument<Task>;

@Schema()
export class Task {
  @Prop()
  titulo: string;

  @Prop()
  descripcion: number;

  @Prop()
  prioridad: string;

  @Prop()
  estado: string;

  @Prop()
  fechaVencimiento: Date;
}

export const TaskSchema = SchemaFactory.createForClass(Task);
