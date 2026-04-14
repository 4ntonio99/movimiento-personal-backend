import { Module } from '@nestjs/common';
import { DatabaseModule } from '../../database/database.module';
import { ProgressCdcRepository } from './infrastructure/persistence/progress-cdc.repo';

@Module({
  imports: [DatabaseModule],
  providers: [ProgressCdcRepository],
  exports: [ProgressCdcRepository],
})
export class ReplicationModule {}