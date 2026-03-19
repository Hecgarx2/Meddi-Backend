import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TasksModule } from './tasks/tasks.module';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb+srv://MeddiTest123:dRiGCKYYKYggGGXK@checkpoint.lkqypk0.mongodb.net/?appName=checkpoint'),
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TasksModule
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
