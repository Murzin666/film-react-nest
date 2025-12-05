import { Test, TestingModule } from '@nestjs/testing';
import { OrderController } from './order.controller';
import { OrderService } from './order.service';
import { CreateOrderDto, TicketDto } from './dto/order.dto';
import { ConflictException } from '@nestjs/common';

const mockOrderService = {
  create: jest.fn(),
};

describe('OrderController', () => {
  let controller: OrderController;
  let service: OrderService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [OrderController],
      providers: [
        {
          provide: OrderService,
          useValue: mockOrderService,
        },
      ],
    }).compile();

    controller = module.get<OrderController>(OrderController);
    service = module.get<OrderService>(OrderService);
    
    jest.clearAllMocks();
  });

  describe('create', () => {
    const mockTicket: TicketDto = {
      film: 'Парадокс Нексуса',
      session: 'session-1',
      row: 6,
      seat: 5,
      price: 350,
    };

    const mockCreateOrderDto: CreateOrderDto = {
      email: 'test@test.com',
      phone: '+79123456789',
      tickets: [mockTicket],
    };

    const mockOrderResult = {
      id: 'order-1',
      email: 'test@test.com',
      phone: '+79123456789',
      tickets: [mockTicket],
      totalPrice: 350,
      status: 'confirmed',
    };

    it('should create order successfully with valid DTO', async () => {
      mockOrderService.create.mockResolvedValue([mockOrderResult]);

      const result = await controller.create(mockCreateOrderDto);

      expect(service.create).toHaveBeenCalledWith(mockCreateOrderDto);
      expect(service.create).toHaveBeenCalledTimes(1);
      expect(result).toEqual({
        items: [mockOrderResult],
      });
    });

    it('should create order with multiple tickets', async () => {
      const multipleTickets: TicketDto[] = [
        { film: 'Парадокс Нексуса', session: 'session-1', row: 5, seat: 5, price: 350 },
        { film: 'Парадокс Нексуса', session: 'session-1', row: 5, seat: 6, price: 350 },
      ];
      
      const orderWithMultipleTickets: CreateOrderDto = {
        email: 'test@test.com',
        phone: '+79123456789',
        tickets: multipleTickets,
      };

      const mockResult = {
        id: 'order-2',
        email: 'test@test.com',
        phone: '+79123456789',
        tickets: multipleTickets,
        totalPrice: 700,
        status: 'confirmed',
      };

      mockOrderService.create.mockResolvedValue([mockResult]);

      const result = await controller.create(orderWithMultipleTickets);

      expect(service.create).toHaveBeenCalledWith(orderWithMultipleTickets);
      expect(result.items[0].tickets).toHaveLength(2);
      expect(result.items[0].totalPrice).toBe(700);
    });

    it('should throw ConflictException when order creation fails', async () => {
      const errorMessage = 'Seats already booked';
      mockOrderService.create.mockRejectedValue(new Error(errorMessage));

      await expect(controller.create(mockCreateOrderDto)).rejects.toThrow(ConflictException);
      await expect(controller.create(mockCreateOrderDto)).rejects.toThrow(errorMessage);
    });

    it('should handle empty result from service', async () => {
      mockOrderService.create.mockResolvedValue([]);

      const result = await controller.create(mockCreateOrderDto);

      expect(result).toEqual({
        items: [],
      });
    });

    it('should handle multiple orders creation', async () => {
      const multipleOrders = [
        { 
          id: 'order-1', 
          email: 'test@test.com',
          phone: '+79123456789',
          tickets: [mockTicket],
          totalPrice: 350 
        },
        { 
          id: 'order-2', 
          email: 'test@test.com',
          phone: '+79123456780',
          tickets: [mockTicket],
          totalPrice: 350 
        },
      ];
      mockOrderService.create.mockResolvedValue(multipleOrders);

      const result = await controller.create(mockCreateOrderDto);

      expect(result.items).toHaveLength(2);
      expect(result.items[0].id).toBe('order-1');
      expect(result.items[1].id).toBe('order-2');
    });
  });

  describe('Error Handling', () => {
    const mockCreateOrderDto: CreateOrderDto = {
      email: 'test@test.com',
      phone: '+79123456789',
      tickets: [
        {
          film: 'Парадокс Нексуса',
          session: 'session-1',
          row: 5,
          seat: 5,
          price: 350,
        },
      ],
    };

    it('should handle session not found error', async () => {
      mockOrderService.create.mockRejectedValue(new Error('Session not found'));

      await expect(controller.create(mockCreateOrderDto)).rejects.toThrow(ConflictException);
      await expect(controller.create(mockCreateOrderDto)).rejects.toThrow('Session not found');
    });

    it('should handle seats already booked error', async () => {
      mockOrderService.create.mockRejectedValue(new Error('Seats already booked'));

      await expect(controller.create(mockCreateOrderDto)).rejects.toThrow(ConflictException);
      await expect(controller.create(mockCreateOrderDto)).rejects.toThrow('Seats already booked');
    });

    it('should handle payment processing error', async () => {
      mockOrderService.create.mockRejectedValue(new Error('Payment processing failed'));

      await expect(controller.create(mockCreateOrderDto)).rejects.toThrow(ConflictException);
      await expect(controller.create(mockCreateOrderDto)).rejects.toThrow('Payment processing failed');
    });
  });
});