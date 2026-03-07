import { Component, OnInit } from '@angular/core';
import { Form, FormControl, FormGroup } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-evt-create',
  templateUrl: './evt-create.component.html',
  styleUrls: ['./evt-create.component.css']
})
export class EvtCreateComponent implements OnInit {

  //01-forcage de type => Boite
  constructor(private dialogRef: MatDialogRef<EvtCreateComponent>) { }

  //02-declaration do from
  form!:FormGroup

  //03-initialisation of form
  ngOnInit(): void {
    this.form = new FormGroup({
      titre: new FormControl(null),
      datedebut: new FormControl(null),
      dateFin: new FormControl(null),
      lieu: new FormControl(null)
    })
  }

  //04-save()
  save() {
        this.dialogRef.close(this.form.value);
    }

  //05-close()
  close() {
        this.dialogRef.close();
    }
}
