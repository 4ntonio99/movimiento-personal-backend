import { Injectable, Inject } from '@nestjs/common';
import { PROGRESS_CONNECTION } from '../../../../database/progress-odbc.provider';
import { Pool } from 'odbc';

@Injectable()
export class ProgressCdcRepository {
  constructor(
    @Inject(PROGRESS_CONNECTION) private readonly odbcPool: Pool
  ) {}

async testConnection() {
  try {
    const query = 'SELECT COUNT(*) as total FROM pub.Empleado';
    const result = await this.odbcPool.query(query) as any[];
    
    if (result.length > 0) {
      const row = result[0];
      const total = row.total ?? row.TOTAL ?? Object.values(row)[0];
      return total;
    }
    
    return 0;
  } catch (error) {
    throw new Error(`Error al consultar Progress: ${error.message}`);
  }
}
}