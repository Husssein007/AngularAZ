import { CommonModule } from "@angular/common";
import { Component, EventEmitter, Input, Output, inject } from "@angular/core";
import { UploadService } from "../../../core/services/upload.service";

@Component({
  selector: "app-image-upload",
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="image-upload-container">
      <!-- Preview Area -->
      <div
        class="preview-area"
        [class.has-image]="previewUrl || currentImageUrl"
      >
        @if (previewUrl || currentImageUrl) {
        <img
          [src]="previewUrl || currentImageUrl"
          [alt]="label"
          class="preview-image"
        />
        <button
          type="button"
          class="remove-btn"
          (click)="removeImage()"
          [disabled]="uploading"
        >
          ✕
        </button>
        } @else {
        <div class="placeholder">
          <svg
            class="upload-icon"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
            />
          </svg>
          <p class="placeholder-text">{{ label }}</p>
          <p class="placeholder-hint">JPG or PNG, max 5MB</p>
        </div>
        }
      </div>

      <!-- Upload Button -->
      <div class="upload-actions">
        <input
          #fileInput
          type="file"
          accept="image/jpeg,image/png"
          (change)="onFileSelected($event)"
          class="file-input"
          [disabled]="uploading"
        />

        <button
          type="button"
          class="btn-upload"
          (click)="fileInput.click()"
          [disabled]="uploading"
        >
          @if (uploading) {
          <span class="spinner"></span>
          Uploading... } @else { Choose Image }
        </button>

        @if (selectedFile && !uploading) {
        <button type="button" class="btn-confirm" (click)="uploadImage()">
          Upload
        </button>
        }
      </div>

      <!-- Error Message -->
      @if (errorMessage) {
      <div class="error-message">
        {{ errorMessage }}
      </div>
      }

      <!-- Success Message -->
      @if (successMessage) {
      <div class="success-message">
        {{ successMessage }}
      </div>
      }

      <!-- File Info -->
      @if (selectedFile) {
      <div class="file-info">
        <p class="file-name">{{ selectedFile.name }}</p>
        <p class="file-size">
          {{ uploadService.formatBytes(selectedFile.size) }}
        </p>
      </div>
      }
    </div>
  `,
  styles: [
    `
      .image-upload-container {
        width: 100%;
      }

      .preview-area {
        width: 100%;
        height: 200px;
        border: 2px dashed rgba(139, 92, 246, 0.3);
        border-radius: 0.75rem;
        display: flex;
        align-items: center;
        justify-content: center;
        position: relative;
        overflow: hidden;
        background: rgba(30, 41, 59, 0.5);
        transition: all 0.3s ease;
      }

      .preview-area:hover {
        border-color: rgba(139, 92, 246, 0.6);
      }

      .preview-area.has-image {
        border-style: solid;
      }

      .preview-image {
        width: 100%;
        height: 100%;
        object-fit: contain;
      }

      .remove-btn {
        position: absolute;
        top: 0.5rem;
        right: 0.5rem;
        width: 2rem;
        height: 2rem;
        border-radius: 50%;
        background: rgba(239, 68, 68, 0.9);
        color: white;
        border: none;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.25rem;
        transition: all 0.2s ease;
      }

      .remove-btn:hover:not(:disabled) {
        background: rgba(220, 38, 38, 1);
        transform: scale(1.1);
      }

      .remove-btn:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }

      .placeholder {
        text-align: center;
        padding: 2rem;
      }

      .upload-icon {
        width: 3rem;
        height: 3rem;
        margin: 0 auto 1rem;
        color: rgba(139, 92, 246, 0.6);
      }

      .placeholder-text {
        font-size: 1rem;
        font-weight: 600;
        color: rgba(255, 255, 255, 0.9);
        margin-bottom: 0.25rem;
      }

      .placeholder-hint {
        font-size: 0.875rem;
        color: rgba(255, 255, 255, 0.5);
      }

      .upload-actions {
        display: flex;
        gap: 0.75rem;
        margin-top: 1rem;
      }

      .file-input {
        display: none;
      }

      .btn-upload,
      .btn-confirm {
        flex: 1;
        padding: 0.75rem 1.5rem;
        border-radius: 0.5rem;
        font-weight: 600;
        border: none;
        cursor: pointer;
        transition: all 0.2s ease;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
      }

      .btn-upload {
        background: rgba(139, 92, 246, 0.2);
        color: #8b5cf6;
        border: 1px solid rgba(139, 92, 246, 0.3);
      }

      .btn-upload:hover:not(:disabled) {
        background: rgba(139, 92, 246, 0.3);
        border-color: rgba(139, 92, 246, 0.5);
      }

      .btn-confirm {
        background: linear-gradient(135deg, #8b5cf6, #3b82f6);
        color: white;
      }

      .btn-confirm:hover:not(:disabled) {
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(139, 92, 246, 0.4);
      }

      .btn-upload:disabled,
      .btn-confirm:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }

      .spinner {
        width: 1rem;
        height: 1rem;
        border: 2px solid rgba(255, 255, 255, 0.3);
        border-top-color: white;
        border-radius: 50%;
        animation: spin 0.6s linear infinite;
      }

      @keyframes spin {
        to {
          transform: rotate(360deg);
        }
      }

      .error-message,
      .success-message {
        margin-top: 0.75rem;
        padding: 0.75rem;
        border-radius: 0.5rem;
        font-size: 0.875rem;
      }

      .error-message {
        background: rgba(239, 68, 68, 0.1);
        border: 1px solid rgba(239, 68, 68, 0.3);
        color: #f87171;
      }

      .success-message {
        background: rgba(34, 197, 94, 0.1);
        border: 1px solid rgba(34, 197, 94, 0.3);
        color: #4ade80;
      }

      .file-info {
        margin-top: 0.75rem;
        padding: 0.75rem;
        background: rgba(30, 41, 59, 0.5);
        border-radius: 0.5rem;
      }

      .file-name {
        font-size: 0.875rem;
        color: rgba(255, 255, 255, 0.9);
        margin-bottom: 0.25rem;
        word-break: break-all;
      }

      .file-size {
        font-size: 0.75rem;
        color: rgba(255, 255, 255, 0.5);
      }
    `,
  ],
})
export class ImageUploadComponent {
  uploadService = inject(UploadService);

  @Input() label = "Upload Image";
  @Input() entityType: "player" | "team" | "highlight" | "news" = "player";
  @Input() currentImageUrl?: string;
  @Output() imageUploaded = new EventEmitter<string>();

  selectedFile: File | null = null;
  previewUrl: string | null = null;
  uploading = false;
  errorMessage: string | null = null;
  successMessage: string | null = null;

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) return;

    const file = input.files[0];

    // Validate file
    const error = this.uploadService.validateFile(file);
    if (error) {
      this.errorMessage = error;
      this.selectedFile = null;
      this.previewUrl = null;
      return;
    }

    this.selectedFile = file;
    this.errorMessage = null;
    this.successMessage = null;

    // Generate preview
    const reader = new FileReader();
    reader.onload = (e) => {
      this.previewUrl = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  }

  uploadImage(): void {
    if (!this.selectedFile) return;

    this.uploading = true;
    this.errorMessage = null;
    this.successMessage = null;

    this.uploadService
      .uploadImage(this.selectedFile, this.entityType)
      .subscribe({
        next: (response) => {
          this.uploading = false;
          this.successMessage = "Image uploaded successfully!";
          this.imageUploaded.emit(response.url);

          // Clear success message after 3 seconds
          setTimeout(() => {
            this.successMessage = null;
          }, 3000);
        },
        error: (error) => {
          this.uploading = false;
          this.errorMessage =
            error.error?.error || "Failed to upload image. Please try again.";
        },
      });
  }

  removeImage(): void {
    this.selectedFile = null;
    this.previewUrl = null;
    this.errorMessage = null;
    this.successMessage = null;
  }
}
