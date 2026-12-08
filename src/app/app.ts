import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CaptureWorkspaceComponent } from './pages/capture-workspace/capture-workspace.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CaptureWorkspaceComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {}
