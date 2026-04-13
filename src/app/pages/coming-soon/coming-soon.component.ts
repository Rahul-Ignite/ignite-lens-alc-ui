import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-coming-soon',
  standalone: true,
  template: `
    <div class="flex flex-col items-center justify-center min-h-[60vh] gap-4 text-on-surface-variant">
      <span class="material-symbols-outlined text-6xl text-primary/40">construction</span>
      <h2 class="font-headline text-2xl font-black text-on-surface">{{ pageName }}</h2>
      <p class="text-sm">This section is under construction</p>
    </div>
  `,
})
export class ComingSoonComponent implements OnInit {
  private route = inject(ActivatedRoute);
  pageName = 'Coming Soon';

  ngOnInit(): void {
    this.pageName = (this.route.snapshot.data['title'] as string) ?? 'Coming Soon';
  }
}
