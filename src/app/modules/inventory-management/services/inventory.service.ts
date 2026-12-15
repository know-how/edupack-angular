import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class InventoryService {
  private readonly base = `${environment.apiUrl}/api/v1/inventory`;

  constructor(private readonly http: HttpClient) {}

  private page(page: number, size: number): HttpParams {
    return new HttpParams().set('page', page).set('size', size).set('sort', 'id,desc');
  }

  listProducts(page = 0, size = 100) { return this.http.get<any>(`${this.base}/products`, { params: this.page(page, size) }); }
  createProduct(body: any) { return this.http.post<any>(`${this.base}/products`, body); }
  updateProduct(id: number, body: any) { return this.http.put<any>(`${this.base}/products/${id}`, body); }
  deleteProduct(id: number) { return this.http.delete<void>(`${this.base}/products/${id}`); }
  lowStock() { return this.http.get<any[]>(`${this.base}/products/low-stock`); }

  listWarehouses(page = 0, size = 100) { return this.http.get<any>(`${this.base}/warehouses`, { params: this.page(page, size) }); }
  createWarehouse(body: any) { return this.http.post<any>(`${this.base}/warehouses`, body); }
  updateWarehouse(id: number, body: any) { return this.http.put<any>(`${this.base}/warehouses/${id}`, body); }
  deleteWarehouse(id: number) { return this.http.delete<void>(`${this.base}/warehouses/${id}`); }

  listPurchaseOrders(page = 0, size = 100) { return this.http.get<any>(`${this.base}/orders/purchase`, { params: this.page(page, size) }); }
  createPurchaseOrder(body: any) { return this.http.post<any>(`${this.base}/orders/purchase`, body); }
  deletePurchaseOrder(id: number) { return this.http.delete<void>(`${this.base}/orders/purchase/${id}`); }

  listSalesOrders(page = 0, size = 100) { return this.http.get<any>(`${this.base}/orders/sales`, { params: this.page(page, size) }); }
  createSalesOrder(body: any) { return this.http.post<any>(`${this.base}/orders/sales`, body); }
  deleteSalesOrder(id: number) { return this.http.delete<void>(`${this.base}/orders/sales/${id}`); }

  listTransactions(page = 0, size = 100) { return this.http.get<any>(`${this.base}/stock/transactions`, { params: this.page(page, size) }); }
  createTransaction(body: any) { return this.http.post<any>(`${this.base}/stock/transactions`, body); }
  listAdjustments(page = 0, size = 100) { return this.http.get<any>(`${this.base}/stock/adjustments`, { params: this.page(page, size) }); }
  createAdjustment(body: any) { return this.http.post<any>(`${this.base}/stock/adjustments`, body); }
  listCounts(page = 0, size = 100) { return this.http.get<any>(`${this.base}/stock/counts`, { params: this.page(page, size) }); }
  createCount(body: any) { return this.http.post<any>(`${this.base}/stock/counts`, body); }
  onHand(productId: number, warehouseId: number) {
    return this.http.get<any>(`${this.base}/stock/on-hand`, { params: new HttpParams().set('productId', productId).set('warehouseId', warehouseId) });
  }
  transfer(body: any) { return this.http.post<any>(`${this.base}/stock/transfers`, body); }

  listCustomers(page = 0, size = 100) { return this.http.get<any>(`${this.base}/customers`, { params: this.page(page, size) }); }
  createCustomer(body: any) { return this.http.post<any>(`${this.base}/customers`, body); }
  updateCustomer(id: number, body: any) { return this.http.put<any>(`${this.base}/customers/${id}`, body); }
  deleteCustomer(id: number) { return this.http.delete<void>(`${this.base}/customers/${id}`); }

  listValuations(page = 0, size = 100) { return this.http.get<any>(`${this.base}/valuations`, { params: this.page(page, size) }); }
  recalculateValuations() { return this.http.post<any[]>(`${this.base}/valuations/recalculate`, {}); }
}
