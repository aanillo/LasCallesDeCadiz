import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CalleService } from '../../services/calle.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-calles',
  imports: [ CommonModule, FormsModule ],
  templateUrl: './calles.component.html',
  styleUrl: './calles.component.css'
})
export class CallesComponent {

    calles: any[] = [];
    search: string = '';

    constructor(private router: Router, private service: CalleService) {}

    ngOnInit() {
      this.getCalles();
    }  

    getCalles() {
      this.service.getCalles().subscribe(data => {
        this.calles = data;
      });
    }

    goToCalle(calle: any) {
      this.router.navigate(['/home/calle', calle.id]);
    }

    get filteredCalle() {
    return this.calles.filter(calle =>
      calle.nombre.toLowerCase().includes(this.search.trim().toLowerCase())
    );
  }

  showCalle() {
    const nombre = this.search.trim().toLowerCase();

    const calleFind = this.calles.find(calle =>
      calle.nombre.toLowerCase() === nombre
    );

    if (calleFind) {
      this.goToCalle(calleFind);
    }
}

}
