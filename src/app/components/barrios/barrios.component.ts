import { Component } from '@angular/core';
import { BarrioService } from '../../services/barrio.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-barrios',
  imports: [ CommonModule, FormsModule ],
  templateUrl: './barrios.component.html',
  styleUrl: './barrios.component.css'
})
export class BarriosComponent {

  barrios: any[] = [];
  search: string = '';

  constructor(private service: BarrioService, private router: Router) {}

  ngOnInit(): void {
    this.getBarrios();
  }

  getBarrios(): void {
    this.service.getBarrios().subscribe(data => {
      this.barrios = data;
    });
  }

  
  goToBarrio(barrio: any) {
    this.router.navigate(['/home/barrio', barrio.id]);
  }

  get filteredBarrio() {
    return this.barrios.filter(barrio =>
      barrio.nombre.toLowerCase().includes(this.search.trim().toLowerCase())
    );
  }

  showBarrio() {
    const nombre = this.search.trim().toLowerCase();

    const barrioFind = this.barrios.find(barrio =>
      barrio.nombre.toLowerCase() === nombre
    );

    if (barrioFind) {
      this.goToBarrio(barrioFind);
    }
}
  

}
