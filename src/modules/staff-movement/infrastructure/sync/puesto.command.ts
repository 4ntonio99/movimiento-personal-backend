import { Command, CommandRunner } from 'nest-commander';
import { PuestoSyncService } from './puesto-sync.service';

@Command({ name: 'sync:puestos', description: 'Sincroniza puestos de Progress a MySQL' })
export class PuestoCommand extends CommandRunner {
  constructor(private readonly syncService: PuestoSyncService) {
    super();
  }

  async run(): Promise<void> {
    await this.syncService.syncAll();
  }
}
