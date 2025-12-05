import { Test, TestingModule } from '@nestjs/testing';
import { FilmsController } from './films.controller';
import { FilmsService } from './films.service';
import { NotFoundException } from '@nestjs/common';

const mockFilmsService = {
  findAll: jest.fn(),
  findSchedule: jest.fn(),
};

describe('FilmsController', () => {
  let controller: FilmsController;
  let service: FilmsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [FilmsController],
      providers: [
        {
          provide: FilmsService,
          useValue: mockFilmsService,
        },
      ],
    }).compile();

    controller = module.get<FilmsController>(FilmsController);
    service = module.get<FilmsService>(FilmsService);
    
    jest.clearAllMocks();
  });

  describe('findAll', () => {
    it('should return films with total count', async () => {
      const mockFilms = [
        { id: '0354a762-8928-427f-81d7-1656f717f39c', title: 'Парадокс Нексуса', about: 'Description 1' },
        { id: '0e33c7f6-27a7-4aa0-8e61-65d7e5effecf', title: 'Архитекторы общества', about: 'Description 2' },
      ];
      mockFilmsService.findAll.mockResolvedValue(mockFilms);

      const result = await controller.findAll();

      expect(service.findAll).toHaveBeenCalledTimes(1);
      expect(result).toEqual({
        total: 2,
        items: mockFilms,
      });
    });

    it('should return empty array when no films found', async () => {
      mockFilmsService.findAll.mockResolvedValue([]);

      const result = await controller.findAll();

      expect(service.findAll).toHaveBeenCalledTimes(1);
      expect(result).toEqual({
        total: 0,
        items: [],
      });
    });

    it('should handle service errors', async () => {
      const error = new Error('Database error');
      mockFilmsService.findAll.mockRejectedValue(error);

      await expect(controller.findAll()).rejects.toThrow('Database error');
      expect(service.findAll).toHaveBeenCalledTimes(1);
    });
  });

  describe('findSchedule', () => {
    it('should return schedule for valid film id', async () => {
      const filmId = '0e33c7f6-27a7-4aa0-8e61-65d7e5effecf';
      const mockSessions = [
        { id: '02a9feb2-fc92-4386-a917-aa79e7f8fd7f', filmId: '0e33c7f6-27a7-4aa0-8e61-65d7e5effecf', time: '2024-06-30T18:00:53+03:00', hall: '1' },
        { id: '043eb8fb-454a-40d2-9ce9-6fe80072bf8b', filmId: '0e33c7f6-27a7-4aa0-8e61-65d7e5effecf', time: '2024-06-30T21:00:53+03:00', hall: '2' },
      ];
      mockFilmsService.findSchedule.mockResolvedValue(mockSessions);

      const result = await controller.findSchedule(filmId);

      expect(service.findSchedule).toHaveBeenCalledWith(filmId);
      expect(service.findSchedule).toHaveBeenCalledTimes(1);
      expect(result).toEqual({
        total: 2,
        items: mockSessions,
      });
    });

    it('should return empty schedule when no sessions found', async () => {
      const filmId = '0e33c7f6-27a7-4aa0-8e61-65d7e5effecf';
      mockFilmsService.findSchedule.mockResolvedValue([]);

      const result = await controller.findSchedule(filmId);

      expect(service.findSchedule).toHaveBeenCalledWith(filmId);
      expect(result).toEqual({
        total: 0,
        items: [],
      });
    });


    it('should handle service errors for schedule', async () => {
      const filmId = '0e33c7f6-27a7-4aa0-8e61-65d7e5effecf';
      const error = new Error('Service unavailable');
      mockFilmsService.findSchedule.mockRejectedValue(error);

      await expect(controller.findSchedule(filmId)).rejects.toThrow('Service unavailable');
      expect(service.findSchedule).toHaveBeenCalledWith(filmId);
    });
  });
});