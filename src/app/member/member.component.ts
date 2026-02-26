import { Component, OnInit } from '@angular/core';
import { Member } from 'src/Models/Member';
import { MemberService } from 'src/Services/member.service';

@Component({
  selector: 'app-member',
  templateUrl: './member.component.html',
  styleUrls: ['./member.component.css']
})
export class MemberComponent implements OnInit {

  //dependency injection to assure decoupling between the component and the service
  constructor(private MS: MemberService) { }
  dataSource: Member[] = []  // for now it's "any", if i had modéle it would be Member (object)?? //datasource is a table??

  displayedColumns: string[] = ['id', 'cin', 'name', 'type', 'createdDate', 'action']; //table headers

  ngOnInit(): void {
    //appeler le service et attendre la reponse
    this.MS.GetAllMembers().subscribe((data) => {this.dataSource = data;})
  }
  delete(id: string) {
    this.MS.deleteMember(id).subscribe(() => {
      this.MS.GetAllMembers().subscribe((data) => {this.dataSource = data;})
    })

  }
}
