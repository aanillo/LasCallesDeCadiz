import { Component, OnInit } from '@angular/core';
import { Calle } from '../../models/calle';
import { ActivatedRoute, Router } from '@angular/router';
import { CalleService } from '../../services/calle.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { BarrioService } from '../../services/barrio.service';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-calle-item',
  imports: [FormsModule, CommonModule],
  templateUrl: './calle-item.component.html',
  styleUrl: './calle-item.component.css'
})
export class CalleItemComponent implements OnInit {

  calle?: Calle;
  nombreBarrio: string = '';
  mapaUrl?: SafeResourceUrl;

  constructor(
    private route: ActivatedRoute,
    private calleService: CalleService,
    private barrioService: BarrioService,
    private router: Router,
    private sanitizer: DomSanitizer
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.calleService.getCalles().subscribe(data => {

      this.calle = data.find(c => c.id === id);

      if (this.calle?.frame) {
        this.mapaUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
          this.calle.frame
        );
      }

      if (this.calle) {
        this.barrioService.getBarrios().subscribe(barrios => {

          const barrio = barrios.find(
            b => Number(b.id) === Number(this.calle?.barrioId)
          );

          this.nombreBarrio = barrio
            ? barrio.nombre
            : 'Barrio desconocido';

        });
      }
    });
  }

  goToCalle(calle: any): void {
    this.router.navigate(['/home/calle', calle.id]);
  }
}