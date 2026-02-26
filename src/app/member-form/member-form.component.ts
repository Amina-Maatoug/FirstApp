import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MemberService } from 'src/Services/member.service';


@Component({
  selector: 'app-member-form',
  templateUrl: './member-form.component.html',
  styleUrls: ['./member-form.component.css']
})
export class MemberFormComponent implements OnInit {
  form!: FormGroup
  constructor(private MS: MemberService,private router: Router) { }

  //initialize the form
  ngOnInit(): void {
    this.form = new FormGroup({
      cin: new FormControl(null,[Validators.required]),
      name: new FormControl(null),
      type: new FormControl(null),
      createdDate: new FormControl(null)
    })
  }

  sub() {
    //recup des données du formulaire
    console.log(this.form.value);

    this.MS.addMember(this.form.value).subscribe(() => {
      this.router.navigate(['']);
    })
  }
}
