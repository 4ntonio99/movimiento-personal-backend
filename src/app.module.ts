import { Module, OnModuleInit } from '@nestjs/common';
import { ReplicationModule } from './modules/replication/replication.module';
import { ProgressCdcRepository } from './modules/replication/infrastructure/persistence/progress-cdc.repo';
import { DatabaseModule } from './database/database.module';
import { StaffMovementModule } from './modules/staff-movement/staff-movement.module'; //

@Module({
  imports: [
    // ... tus otros módulos (DatabaseModule, StaffModule, etc)
    ReplicationModule,
    DatabaseModule, 
    StaffMovementModule
  ],
})
export class AppModule {

}