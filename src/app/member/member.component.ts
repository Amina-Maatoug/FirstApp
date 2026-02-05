import { Component } from '@angular/core';

@Component({
  selector: 'app-member',
  templateUrl: './member.component.html',
  styleUrls: ['./member.component.css']
})
export class MemberComponent {
  dataSource: any[] = [ // for now it's "any", if i had modéle it would be member (object)?? //datasource is a table??
    {
      id: '1234',
      cin: '24578',
      name: 'imen',
      type: 'teacher',
      createdDate: '12/12/2020'
    },{}

  ]

  displayedColumns: string[] = ['id', 'cin', 'name', 'type', 'createdDate','action']; //table headers


}
