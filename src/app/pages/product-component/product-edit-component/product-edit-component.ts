import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProductService } from '../../../services/product-service';
import { switchMap } from 'rxjs';
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';
import { NgForOf } from '@angular/common';

@Component({
  selector: 'app-product-edit-component',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatSelectModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    RouterLink,
    MatOptionModule,
    NgForOf
  ],
  templateUrl: './product-edit-component.html',
  styleUrls: ['./product-edit-component.css'],
})
export class ProductEditComponent {
  form!: FormGroup;
  id!: number;
  isEdit!: boolean;

  categories: any[] = [];
  families: any[] = [];
  laboratories: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.form = new FormGroup({
      idProduct: new FormControl(),
      name: new FormControl(''),
      description: new FormControl(''),
      presentation: new FormControl(''),
      unitPrice: new FormControl(''),
      stock: new FormControl(''),
      expired: new FormControl(''),
      category: new FormControl(null),
      family: new FormControl(null),
      laboratory: new FormControl(null),
    });

    this.route.params.subscribe((data) => {
      this.id = data['id'];
      this.isEdit = data['id'] != null;
      this.initForm();
    });

    this.loadSelectData();
  }

  private loadSelectData() {
    this.productService.listCategories().subscribe({
      next: (data) => (this.categories = data),
      error: (err) => console.error('Error loading categories:', err),
    });
    this.productService.listFamilies().subscribe({
      next: (data) => (this.families = data),
      error: (err) => console.error('Error loading families:', err),
    });
    this.productService.listLaboratories().subscribe({
      next: (data) => (this.laboratories = data),
      error: (err) => console.error('Error loading laboratories:', err),
    });
  }

  initForm() {
    if (this.isEdit) {
      this.productService.findById(this.id).subscribe((data: any) => {
        this.form.patchValue({
          idProduct: data.idProduct,
          name: data.name,
          description: data.description,
          presentation: data.presentation,
          unitPrice: data.unitPrice,
          stock: data.stock,
          expired: data.expired,
          category: data.idCategory,
          family: data.idFamily,
          laboratory: data.idLaboratory
        });
      });
    }
  }

  persist() {
    const product: any = {
      idProduct: this.form.value['idProduct'],
      name: this.form.value['name'],
      description: this.form.value['description'],
      presentation: this.form.value['presentation'],
      unitPrice: this.form.value['unitPrice'],
      stock: this.form.value['stock'],
      expired: this.form.value['expired'],
      idCategory: this.form.value['category'],
      idFamily: this.form.value['family'],
      idLaboratory: this.form.value['laboratory']
    };

    if (this.isEdit) {
      this.productService.update(this.id, product).subscribe(() => {
        this.productService.findAll().subscribe((data) => {
          this.productService.setProductChange(data);
          this.productService.setMessageChange('PRODUCT UPDATED!');
          this.router.navigate(['/pages/product']);
        });
      });
    } else {
      this.productService
        .save(product)
        .pipe(switchMap(() => this.productService.findAll()))
        .subscribe((data) => {
          this.productService.setProductChange(data);
          this.productService.setMessageChange('PRODUCT CREATED!');
          this.router.navigate(['/pages/product']);
        });
    }
  }
}
