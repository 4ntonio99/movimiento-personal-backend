import { Command, CommandRunner } from 'nest-commander';
import { AdscripcionSyncService } from './adscripcion-sync.service';

@Command({ name: 'sync:adscripciones', description: 'Sincroniza adscripciones de Progress a MySQL' })
export class AdscripcionCommand extends CommandRunner {
  constructor(private readonly syncService: AdscripcionSyncService) {
    super();
  }

  async run(): Promise<void> {
    try {
      await this.syncService.syncAll();
      console.log('✅ Proceso completado con éxito.');
    } catch (error) {
      console.error('❌ Error en la sincronización:', error);
    }
  }
}
