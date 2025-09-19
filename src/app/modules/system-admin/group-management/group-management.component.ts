import {Component, inject, OnInit} from '@angular/core';
import {GroupService} from "../service/groups/group.service";
import {Group} from "../interfaces/group";
import {map, of} from "rxjs";
import {TableDataItemInterface, TableActionInterface} from "../../../utilities"
import {CreateButtonInterface} from "../../../utilities/interfaces/CreateButtonInterface";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {TranslateService} from "@ngx-translate/core";
import {ToastrService} from "ngx-toastr";
import {HttpErrorResponse} from "@angular/common/http";
import {TableColumnHeader} from "../../../utilities/interfaces/TableColumnHeader";

@Component({
    selector: 'app-group-management',
    templateUrl: './group-management.component.html',
    styleUrl: './group-management.component.scss',
    standalone: false
})
export class GroupManagementComponent implements OnInit{
  private readonly formBuilder = inject(FormBuilder);
  groups = this.groupService.groups;
  tableData: TableDataItemInterface[] = [];
  modalOpen: boolean = false;

  groupForm!: FormGroup;

  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Name', value: 'name' },
    { header: 'Status', value: 'active' },];
  tableActions: TableActionInterface[] = [
    {
      label: "Edit",
      icon: "edit_note",
      color: "accent",
      function: (data: TableDataItemInterface) => {
        console.log("edit", data);
      },
    },
    {
      label: "Active",
      icon: "edit_note",
      color: "accent",
      function: (data: TableDataItemInterface) => {
        this.deactivateGroup(data['id'], data['active']);
      },
    },
    {
      label: "Delete",
      icon: "delete",
      color: "warn",
      function: (data: TableDataItemInterface) => {
        this.deleteGroup(data['id']);
      },
    },
  ];
  createButton: CreateButtonInterface[] = [{
    label: "Add Group",
    icon: "add_circle",
    modalId: "CREATEGROUP",
    function: () => {
      this.openModal();
    }
  }];

  constructor(
    private groupService: GroupService,
    private toastr: ToastrService,
    private translateService: TranslateService
  ) {
    this.groupForm = this.formBuilder.group({
      name: ['', [Validators.required/*, Validators.email*/]]
    });
  }

  ngOnInit(): void {
    this.loadData();
  }

  loadData() {
    this.groupService.loadAllGroups()
      .pipe(
        map((groups) => {
          if(groups) {
            return groups.map((group) => ({
              id: group.id,
              name: group.name,
              createdDate: group.createdDate,
              active: group.active
            }));
          } else {
            return [];
          }
        })
      )
      .subscribe((data) => {
        this.tableData = data;
      });
  }

  createGroup() {
    if (!this.groupForm.valid) {
      this.toastr.error(this.translateService.instant("group.formInvalid"));
      return;
    }
    this.groupService.createGroup(this.groupForm.value)
      .subscribe({
        next: (group) => {
          if(group) {
            console.log("group created", group);
            this.toastr.success(this.translateService.instant("group.createSuccessMessage"), undefined,{
              progressBar: true,
              positionClass: 'toast-top-right',
            });
          }
          this.loadData();
        },
        error: (error: HttpErrorResponse) => {
          console.error("API error", error);
          let errorMessage = this.translateService.instant("group.createFailed");
          if(error.error && error.error.message) {
            errorMessage +=  `. ${error.error.message}`;
          }
          this.toastr.error(errorMessage, undefined,{
            progressBar: true,
            positionClass: 'toast-bottom-right',
          });
        }
      });

  }

  editGroup() {
    const group: Group = {
      createdBy: 0,
      createdDate: "",
      deleted: false,
      lastModifiedBy: 0,
      lastModifiedDate: "",
      version: 1,
      name: "Edited Group", active: true, id: 2
    };
    this.groupService.editGroup(2, group)
      .subscribe((editedGroup) => {
        if (editedGroup) {
          console.log("group edited", editedGroup);
        }
      });
  }

  deleteGroup(id: number) {
    console.log(id)
    this.groupService.deleteGroup(id)
      .subscribe((value) => {
        if (value) {
          console.log("group deleted");
        }
        this.loadData();
      });
  }

  deactivateGroup(id: number, status: boolean) {
    this.groupService.deactivateGroup(id,status)
      .subscribe({
        next: (group) => {
          if(group){
            this.toastr.success(this.translateService.instant("group.updateSuccessMessage"), undefined,{
              progressBar: true,
              positionClass: 'toast-top-right',
            });
            this.loadData();
          }
        },
        error: (error: HttpErrorResponse) => {
          let errorMessage =  this.translateService.instant("group.updateFailed");
          if(error.error && error.error.message) {
            errorMessage = `Error deactivating group: ${error.error.message}`;
          } else {
            errorMessage = `Error deactivating group`;
          }
          this.toastr.error(errorMessage, undefined,{
            progressBar: true,
            positionClass: 'toast-bottom-right',
          });
        }
      });

  }

  openModal() {
    this.modalOpen = true;
  }

  closeModal(){
    this.modalOpen = false;
  }
}
