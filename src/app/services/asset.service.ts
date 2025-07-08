import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { Asset } from '../models/asset.model';

/**
 * Service for managing asset data and API interactions.
 * Provides CRUD operations for assets and maintains a reactive stream of asset data.
 */
@Injectable({
  providedIn: 'root'
})
export class AssetService {
  /** Base URL for the assets API endpoint */
  private readonly API_URL = 'http://localhost:8080/api/v1/assets';
  
  /** BehaviorSubject to manage and emit asset data changes */
  private assetsSubject = new BehaviorSubject<Asset[]>([]);
  
  /** Observable stream of assets for components to subscribe to */
  public assets$ = this.assetsSubject.asObservable();

  /**
   * Constructor initializes the service and loads initial asset data.
   * @param http - Angular HTTP client for making API requests
   */
  constructor(private http: HttpClient) {
    this.loadAssets();
  }

  /**
   * Loads all assets from the API and updates the assets stream.
   * Automatically handles errors by logging them to the console.
   */
  loadAssets(): void {
    this.http.get<Asset[]>(this.API_URL).subscribe({
      next: (assets) => this.assetsSubject.next(assets),
      error: (error) => console.error('Error loading assets:', error)
    });
  }

  /**
   * Creates a new asset via the API.
   * @param asset - Asset data without ID (ID will be auto-generated)
   * @returns Observable that emits the created asset with generated ID
   */
  createAsset(asset: Omit<Asset, 'id'>): Observable<Asset> {
    return this.http.post<Asset>(this.API_URL, asset);
  }

  /**
   * Retrieves a specific asset by its ID.
   * @param id - The unique identifier of the asset
   * @returns Observable that emits the requested asset
   */
  getAssetById(id: number): Observable<Asset> {
    return this.http.get<Asset>(`${this.API_URL}/${id}`);
  }

  /**
   * Updates the status of a specific asset.
   * @param id - The unique identifier of the asset to update
   * @param status - The new status to assign to the asset
   * @returns Observable that emits the updated asset
   */
  updateAssetStatus(id: number, status: string): Observable<Asset> {
    return this.http.put<Asset>(`${this.API_URL}/${id}/status?status=${status}`, {});
  }
}
