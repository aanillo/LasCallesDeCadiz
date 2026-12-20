import { Component } from '@angular/core';
import { Calle } from '../../models/calle';
import { ActivatedRoute, Router } from '@angular/router';
import { CalleService } from '../../services/calle.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { BarrioService } from '../../services/barrio.service';

@Component({
  selector: 'app-calle-item',
  imports: [ FormsModule, CommonModule ],
  templateUrl: './calle-item.component.html',
  styleUrl: './calle-item.component.css'
})
export class CalleItemComponent {

  calle?: Calle;
  nombreBarrio: string = '';

  constructor(
    private route: ActivatedRoute,
    private calleService: CalleService,
    private barrioService: BarrioService,
    private router: Router
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.calleService.getCalles().subscribe(data => {
      this.calle = data.find(b => b.id === id);
    });

    this.barrioService.getBarrios().subscribe(data => {
      const barrio = data.find(
      b => Number(b.id) === Number(this.calle?.barrioId)
    );

    this.nombreBarrio = barrio ? barrio.nombre : 'Barrio desconocido';
    });

  }

  goToCalle(calle: any): void {
    this.router.navigate(['/home/calle', calle.id]);
  }
}
