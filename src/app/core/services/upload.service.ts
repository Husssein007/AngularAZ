import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable, inject } from "@angular/core";
import { Observable } from "rxjs";
import { environment } from "../../../environments/environment";

export interface UploadResponse {
  url: string;
  fileName: string;
  size: number;
  contentType: string;
}

export interface UploadStats {
  totalFiles: number;
  totalSize: number;
  totalSizeFormatted: string;
  byEntityType: {
    [key: string]: {
      count: number;
      size: number;
      sizeFormatted: string;
    };
  };
}

@Injectable({
  providedIn: "root",
})
export class UploadService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/upload`;

  /**
   * Upload an image file
   * @param file Image file (JPG/PNG, max 5MB)
   * @param entityType Entity type: player, team, highlight, news
   * @returns Observable with upload response
   */
  uploadImage(
    file: File,
    entityType: "player" | "team" | "highlight" | "news"
  ): Observable<UploadResponse> {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("entityType", entityType);

    const token = localStorage.getItem("token");
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });

    return this.http.post<UploadResponse>(this.apiUrl, formData, { headers });
  }

  /**
   * Delete an uploaded image
   * @param entityType Entity type
   * @param fileName File name to delete
   */
  deleteImage(entityType: string, fileName: string): Observable<any> {
    const token = localStorage.getItem("token");
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });

    return this.http.delete(`${this.apiUrl}/${entityType}/${fileName}`, {
      headers,
    });
  }

  /**
   * Get upload statistics
   */
  getUploadStats(): Observable<UploadStats> {
    const token = localStorage.getItem("token");
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });

    return this.http.get<UploadStats>(`${this.apiUrl}/stats`, { headers });
  }

  /**
   * Update player photo URL
   */
  updatePlayerPhoto(playerId: number, photoUrl: string): Observable<any> {
    const token = localStorage.getItem("token");
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    });

    return this.http.patch(
      `${environment.apiUrl}/players/${playerId}/photo`,
      { imageUrl: photoUrl },
      { headers }
    );
  }

  /**
   * Update team logo URL
   */
  updateTeamLogo(teamId: number, logoUrl: string): Observable<any> {
    const token = localStorage.getItem("token");
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    });

    return this.http.patch(
      `${environment.apiUrl}/teams/${teamId}/logo`,
      { imageUrl: logoUrl },
      { headers }
    );
  }

  /**
   * Validate file before upload
   * @param file File to validate
   * @returns Error message or null if valid
   */
  validateFile(file: File): string | null {
    const maxSize = 5 * 1024 * 1024; // 5MB
    const allowedTypes = ["image/jpeg", "image/png"];
    const allowedExtensions = [".jpg", ".jpeg", ".png"];

    // Check file size
    if (file.size > maxSize) {
      return `File size exceeds maximum limit of 5MB. Your file is ${(
        file.size /
        1024 /
        1024
      ).toFixed(2)}MB.`;
    }

    // Check file type
    if (!allowedTypes.includes(file.type)) {
      return `Invalid file type. Only JPG and PNG files are allowed.`;
    }

    // Check file extension
    const extension = file.name
      .substring(file.name.lastIndexOf("."))
      .toLowerCase();
    if (!allowedExtensions.includes(extension)) {
      return `Invalid file extension. Only .jpg, .jpeg, and .png files are allowed.`;
    }

    return null;
  }

  /**
   * Format bytes to human-readable string
   */
  formatBytes(bytes: number): string {
    if (bytes === 0) return "0 B";
    const k = 1024;
    const sizes = ["B", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${(bytes / Math.pow(k, i)).toFixed(2)} ${sizes[i]}`;
  }
}
