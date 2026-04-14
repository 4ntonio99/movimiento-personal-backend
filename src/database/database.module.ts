import { Module, Global } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { ProgressOdbcProvider, PROGRESS_CONNECTION } from './progress-odbc.provider';

import { AdscripcionEntity } from '../modules/staff-movement/infrastructure/persistence/adscripcion.entity';
import { PuestoEntity } from '../modules/staff-movement/infrastructure/persistence/puesto.entity';
import { MovPerEntity } from '../modules/staff-movement/infrastructure/persistence/mov-per.entity';


@Global()
@Module({
  imports: [
    // --- 1. CONFIGURACIÓN DE LA CONEXIÓN PRINCIPAL (MySQL) ---
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',         
      port: 3306,               
      username: 'root',   
      password: '130126',  
      database: 'sistema_movimiento_personal',

      
      
      // --- 2. REGISTRO DE ENTIDADES ---
      entities: [AdscripcionEntity, PuestoEntity, MovPerEntity],
      synchronize: true, //¡¡¡¡¡¡¡CAMBIAR A FALSE ANTES DE ENTRAR A PRODUCCION!!!!!!!
      
      // --- 3. CONFIGURACIÓN DE DESARROLLO ---
      
      logging: ['query', 'error'],
    }),
  ],
  providers: [
    ProgressOdbcProvider,
  ],
  exports: [
    TypeOrmModule,       
    PROGRESS_CONNECTION,
  ],
})
export class DatabaseModule {}
