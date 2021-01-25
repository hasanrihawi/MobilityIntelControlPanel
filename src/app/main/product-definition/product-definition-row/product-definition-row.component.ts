import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { IProduct } from '@app/main/models/products.model';
import { ProductResourcesService } from '@app/main/product-resources/product-resources.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { SnotifyPosition, SnotifyService } from 'ng-snotify';

@Component({
  selector: '[app-product-definition-row]',
  templateUrl: './product-definition-row.component.html',
  styleUrls: ['./product-definition-row.component.scss']
})
export class ProductDefinitionRowComponent implements OnInit {
  @Input() value: IProduct;
  @Output() onDelete = new EventEmitter<IProduct>();
  @Output() onUpdate = new EventEmitter<IProduct>();
  constructor(private modalService: NgbModal, private productResourcesService: ProductResourcesService, private snotifyService: SnotifyService,) { }
  productName: string = "";
  oldProductName: string = "";
  newProductName: string = "";
  ngOnInit(): void {
  }
  rename(content: any) {
    this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title' }).result.then((result) => {
      if (result == "ok") {
        this.productResourcesService.renameProduct({
          oldName: this.oldProductName,
          newName: this.newProductName,
          referenceId: this.value.referenceId
        }).subscribe(d => {
          this.value.name = this.newProductName;
          this.onUpdate.emit(this.value);
          this.snotifyService.success("The product has been renamed successfuly", {
            position: SnotifyPosition.centerTop,
            timeout: 3000,
          });
        }, (error) => {
          console.log(error);
          this.snotifyService.error("The product not renamed, please make sure the provided product name is matching, and if you have a permissions to remove it", {
            position: SnotifyPosition.centerTop,
            timeout: 3000,
          });

        });
      }
    }, (reason) => {
      // this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
    });
  }

  deleteProduct(content: any) {
    this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title' }).result.then((result) => {
      if (result == "ok") {
        this.productResourcesService.deleteProduct({
          name: this.productName,
          referenceId: this.value.referenceId
        }).subscribe(d => {
          this.onDelete.emit(this.value);
          this.snotifyService.success("The product has been removed successfuly", {
            position: SnotifyPosition.centerTop,
            timeout: 3000,
          });
        }, (error) => {
          console.log(error);
          this.snotifyService.error("The product not removed, please make sure the provided product name is matching, and if you have a permissions to remove it", {
            position: SnotifyPosition.centerTop,
            timeout: 3000,
          });

        });
      }
    }, (reason) => {

    });
  }
}
