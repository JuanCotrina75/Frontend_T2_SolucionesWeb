import { Component, ViewChild } from '@angular/core';
import { ProductService } from '../../services/product-service';
import { Product } from '../../model/product';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { RouterLink, RouterOutlet } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { switchMap } from 'rxjs';
import { CommonModule, CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [
    CommonModule,      
    CurrencyPipe,
    MatTableModule,
    MatFormFieldModule,
    MatInputModule,
    MatPaginatorModule,
    MatButtonModule,
    MatIconModule,
    MatSortModule,
    RouterOutlet,
    RouterLink
  ],
  templateUrl: './product-component.html',
  styleUrl: './product-component.css',
})
export class ProductComponent {
  dataSource: MatTableDataSource<Product>;

  columnsDefinitions = [
    { def: 'idProduct', label: 'ID', hide: true }, 
    { def: 'name', label: 'NAME', hide: false },
    { def: 'description', label: 'DESCRIPTION', hide: false },
    { def: 'presentation', label: 'PRESENTATION', hide: false }, 
    { def: 'unitPrice', label: 'UNIT PRICE', hide: false },
    { def: 'stock', label: 'STOCK', hide: false },
    { def: 'expired', label: 'EXPIRED DATE', hide: false }, 
    { def: 'category', label: 'CATEGORY', hide: false }, 
    { def: 'family', label: 'FAMILY', hide: false },  
    { def: 'laboratory', label: 'LABORATORY', hide: false },
    { def: 'actions', label: 'ACTIONS', hide: false },
  ];

  // ...


  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;

  constructor(
    private productService: ProductService,
    private _snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    // Cargar datos al iniciar el componente
    this.productService.findAll().subscribe(data => this.createTable(data));

    // Escuchar cambios en la lista de productos
    this.productService.getProductChange().subscribe(data => this.createTable(data));

    // Escuchar mensajes (notificaciones)
    this.productService.getMessageChange().subscribe(msg => 
      this._snackBar.open(msg, 'INFO', { 
        duration: 2000, 
        horizontalPosition: 'right', 
        verticalPosition: 'bottom' 
      })
    );
  }

  createTable(data: Product[]) {
    this.dataSource = new MatTableDataSource(data);
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  getDisplayedColumns() {
    return this.columnsDefinitions.filter(cd => !cd.hide).map(cd => cd.def);
  }

  applyFilter(event: any) {
    this.dataSource.filter = event.target.value.trim().toLowerCase();
  }

  delete(id: number) {
  const confirmDelete = confirm("¿Estás seguro de que quieres eliminar este producto?");
  if (confirmDelete) {
    this.productService.delete(id)
      .pipe(switchMap(() => this.productService.findAll()))
      .subscribe({
        next: (data) => {
          this.productService.setProductChange(data);
          this.productService.setMessageChange('PRODUCT DELETED!');
        },
        error: (err) => {
          console.error("Error al eliminar:", err);
        }
      });
    }
  }

}

