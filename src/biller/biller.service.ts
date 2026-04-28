import { HttpService } from '@nestjs/axios';
import { Inject, Injectable } from '@nestjs/common';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class BillerService {
  constructor(
    @Inject('BILLER_API_URI') private readonly apiUri: string,
    private readonly httpService: HttpService,
  ) {}

  async emitirComprobante(payload: any): Promise<any> {
    const response = await firstValueFrom(
      this.httpService.post(`${this.apiUri}/comprobantes/crear`, payload),
    );

    return response.data;
  }

  async anularComprobante(payload: any): Promise<any> {
    const response = await firstValueFrom(
      this.httpService.post(`${this.apiUri}/comprobantes/anular`, payload),
    );

    return response.data;
  }

  async emitirRecibo(payload: any): Promise<any> {
    const response = await firstValueFrom(
      this.httpService.post(`${this.apiUri}/recibos/crear`, payload),
    );

    return response.data;
  }

  async crearCliente(payload: any): Promise<any> {
    const response = await firstValueFrom(
      this.httpService.post(`${this.apiUri}/clientes/crear`, payload),
    );

    return response.data;
  }

  async obtenerComprobantes(params: any): Promise<any> {
    const response = await firstValueFrom(
      this.httpService.get(`${this.apiUri}/comprobantes/obtener`, {
        params: params,
      }),
    );

    return response.data;
  }

  async obtenerPdf(id: number): Promise<any> {
    const response = await firstValueFrom(
      this.httpService.get(`${this.apiUri}/comprobantes/pdf`, {
        params: { id },
      }),
    );

    return response.data;
  }

  async obtenerComprobantesRecibidosDGI(
    desde: string,
    hasta: string,
  ): Promise<any> {
    const response = await firstValueFrom(
      this.httpService.get(`${this.apiUri}/comprobantes/recibidos/obtener`, {
        params: { fecha_desde: desde, fecha_hasta: hasta },
      }),
    );

    return response.data;
  }
}
