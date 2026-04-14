import { Provider, OnApplicationShutdown } from '@nestjs/common';
import * as odbc from 'odbc';

export const PROGRESS_CONNECTION = 'PROGRESS_CONNECTION';

export const ProgressOdbcProvider: Provider = {
  provide: PROGRESS_CONNECTION,
  useFactory: async () => {
    // 1. Construimos la cadena de conexión con tus datos
    const connectionString = [
      `Driver={Progress OpenEdge 12.1 Driver}`,
      `HostName=192.168.123.170`,
      `PortNumber=3054`,
      `DatabaseName=prueba`,
      `UID=sysprogress`,
      `PWD=130126`,
      'FetchBufferSize=2048;' +
      'DefaultRecordDisplayScale=0;' +
      'VarcharPrecisionLimit=4000;',

      `Protocol=TCPIP`
    ].join(';');

    try {
      // 2. Creamos un Pool de conexiones. 
      const pool = await odbc.pool({
        connectionString,
        initialSize: 1, // Una conexión siempre abierta
        maxSize: 4,     // Máximo 4 conexiones simultáneas para la replicación
        connectionTimeout: 10000, // 10 segundos para fallar si no conecta
      });

      console.log('✅ Conexión establecida con Progress OpenEdge (Host: 192.168.123.170)');
      return pool;
    } catch (error) {
      console.error('❌ Error conectando a Progress OpenEdge via ODBC:');
      console.error(error.message);
      // Lanzamos el error para que NestJS no arranque si la base de datos origen está caída
      throw error;
    }
  },
};
