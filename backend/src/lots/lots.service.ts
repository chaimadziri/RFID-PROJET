import { Injectable } from '@nestjs/common';
import { LotDto } from './dto/lot.dto.js';
import {
  StationDto,
  ConnectionDto,
  LotPositionDto,
  LotMapDto,
} from './dto/lot-map.dto.js';

interface LotRoute {
  lotIndex: number;
  route: string[];
  /** Seconds to traverse one segment */
  segmentDuration: number;
  /** Offset so lots don't all start at the same phase */
  phaseOffset: number;
}

@Injectable()
export class LotsService {
  private readonly lots: LotDto[] = [
    { id: 'lot-001', rfidTag: 'RFID-4A8B-C3D2', destination: 'Warehouse B', status: 'in-transit' },
    { id: 'lot-002', rfidTag: 'RFID-7F1E-A9B4', destination: 'Assembly Line 3', status: 'arrived' },
    { id: 'lot-003', rfidTag: 'RFID-2C5D-E8F0', destination: 'Quality Control', status: 'in-transit' },
    { id: 'lot-004', rfidTag: 'RFID-9A3B-D6C1', destination: 'Shipping Dock', status: 'pending' },
    { id: 'lot-005', rfidTag: 'RFID-5E7F-B2A8', destination: 'Warehouse A', status: 'arrived' },
    { id: 'lot-006', rfidTag: 'RFID-1D4C-F3E9', destination: 'Assembly Line 1', status: 'in-transit' },
    { id: 'lot-007', rfidTag: 'RFID-8B6A-C7D5', destination: 'Warehouse B', status: 'error' },
  ];

  private readonly stations: StationDto[] = [
    { id: 'receiving', name: 'Receiving Dock', x: 80, y: 200 },
    { id: 'warehouseA', name: 'Warehouse A', x: 260, y: 100 },
    { id: 'warehouseB', name: 'Warehouse B', x: 260, y: 300 },
    { id: 'assemblyLine1', name: 'Assembly Line 1', x: 500, y: 100 },
    { id: 'assemblyLine3', name: 'Assembly Line 3', x: 500, y: 300 },
    { id: 'qualityControl', name: 'Quality Control', x: 720, y: 200 },
    { id: 'shippingDock', name: 'Shipping Dock', x: 920, y: 200 },
  ];

  private readonly connections: ConnectionDto[] = [
    { from: 'receiving', to: 'warehouseA' },
    { from: 'receiving', to: 'warehouseB' },
    { from: 'warehouseA', to: 'assemblyLine1' },
    { from: 'warehouseB', to: 'assemblyLine3' },
    { from: 'assemblyLine1', to: 'qualityControl' },
    { from: 'assemblyLine3', to: 'qualityControl' },
    { from: 'qualityControl', to: 'shippingDock' },
  ];

  private readonly lotRoutes: LotRoute[] = [
    // lot-001: in-transit via bottom path
    { lotIndex: 0, route: ['receiving', 'warehouseB', 'assemblyLine3', 'qualityControl', 'shippingDock'], segmentDuration: 8, phaseOffset: 0 },
    // lot-002: arrived at assemblyLine3
    { lotIndex: 1, route: ['receiving', 'warehouseB', 'assemblyLine3'], segmentDuration: 8, phaseOffset: 0 },
    // lot-003: in-transit via top path
    { lotIndex: 2, route: ['receiving', 'warehouseA', 'assemblyLine1', 'qualityControl'], segmentDuration: 10, phaseOffset: 3 },
    // lot-004: pending at receiving
    { lotIndex: 3, route: ['receiving', 'warehouseA', 'assemblyLine1', 'qualityControl', 'shippingDock'], segmentDuration: 8, phaseOffset: 0 },
    // lot-005: arrived at warehouseA
    { lotIndex: 4, route: ['receiving', 'warehouseA'], segmentDuration: 8, phaseOffset: 0 },
    // lot-006: in-transit via top path
    { lotIndex: 5, route: ['receiving', 'warehouseA', 'assemblyLine1', 'qualityControl', 'shippingDock'], segmentDuration: 7, phaseOffset: 5 },
    // lot-007: error, frozen at warehouseB
    { lotIndex: 6, route: ['receiving', 'warehouseB'], segmentDuration: 8, phaseOffset: 0 },
  ];

  private readonly startTime = Date.now();

  findAll(): LotDto[] {
    return [...this.lots];
  }

  getMap(): LotMapDto {
    const now = Date.now();
    const elapsed = (now - this.startTime) / 1000;

    const lotPositions: LotPositionDto[] = this.lotRoutes.map((lr) => {
      const lot = this.lots[lr.lotIndex];
      const lastStationIndex = lr.route.length - 1;

      if (lot.status === 'pending') {
        return {
          id: lot.id,
          rfidTag: lot.rfidTag,
          status: lot.status,
          currentStation: lr.route[0],
          nextStation: null,
          progress: 0,
        };
      }

      if (lot.status === 'arrived') {
        return {
          id: lot.id,
          rfidTag: lot.rfidTag,
          status: lot.status,
          currentStation: lr.route[lastStationIndex],
          nextStation: null,
          progress: 0,
        };
      }

      if (lot.status === 'error') {
        return {
          id: lot.id,
          rfidTag: lot.rfidTag,
          status: lot.status,
          currentStation: lr.route[lastStationIndex],
          nextStation: null,
          progress: 0,
        };
      }

      // in-transit: animate through the route using timestamp
      const totalSegments = lastStationIndex;
      if (totalSegments <= 0) {
        return {
          id: lot.id,
          rfidTag: lot.rfidTag,
          status: lot.status,
          currentStation: lr.route[0],
          nextStation: null,
          progress: 0,
        };
      }
      const totalDuration = totalSegments * lr.segmentDuration;
      const t = (elapsed + lr.phaseOffset) % totalDuration;
      const segmentIndex = Math.min(
        Math.floor(t / lr.segmentDuration),
        totalSegments - 1,
      );
      const progress = (t - segmentIndex * lr.segmentDuration) / lr.segmentDuration;

      return {
        id: lot.id,
        rfidTag: lot.rfidTag,
        status: lot.status,
        currentStation: lr.route[segmentIndex],
        nextStation: lr.route[segmentIndex + 1],
        progress: Math.min(progress, 1),
      };
    });

    return {
      stations: this.stations,
      connections: this.connections,
      lots: lotPositions,
    };
  }
}
