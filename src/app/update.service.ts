import { Injectable, inject } from '@angular/core';
import { SwUpdate, VersionReadyEvent } from '@angular/service-worker';
import { MatSnackBar } from '@angular/material/snack-bar';
import { filter } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class UpdateService {
  private readonly swUpdate = inject(SwUpdate);
  private readonly snackBar = inject(MatSnackBar);

  init() {
    if (!this.swUpdate.isEnabled) return;

    this.swUpdate.versionUpdates
      .pipe(filter((e): e is VersionReadyEvent => e.type === 'VERSION_READY'))
      .subscribe(() => this.showPrompt());

    setInterval(() => {
      this.swUpdate.checkForUpdate().catch(() => {});
    }, 30 * 60 * 1000);
  }

  private showPrompt() {
    this.snackBar
      .open('نسخه‌ی جدید آماده‌ست', 'به‌روزرسانی', { direction: 'rtl' })
      .onAction()
      .subscribe(() => document.location.reload());
  }
}