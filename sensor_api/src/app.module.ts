import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SensorModule } from './sensor/sensor.module';
import { MongooseModule } from '@nestjs/mongoose';



@Module({
    imports: [
        MongooseModule.forRoot("mongodb://localhost:27017/DSM44"),
        SensorModule,
       
    ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
