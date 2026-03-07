import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { Evt } from 'src/Models/Evt';
import { EventService } from 'src/Services/event.service';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { EvtCreateComponent } from '../evt-create/evt-create.component';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-event',
  templateUrl: './event.component.html',
  styleUrls: ['./event.component.css']
})
export class EventComponent implements OnInit, AfterViewInit {
  //dataSource: Evt[] = [];
  dataSource:MatTableDataSource<Evt> = new MatTableDataSource<Evt>();
  displayedColumns: string[] = ['id', 'titre', 'datedebut', 'dateFin', 'Lieu','actions']; //table headers

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  constructor(private EX: EventService, private dialog:MatDialog) { }
  

  open() {
    //code to open the dialog
    this.dialog.open(EvtCreateComponent)
  }

  ngOnInit(): void {
    this.fetchEvents();
  }

  fetchEvents(): void {
    this.EX.GetAllEvents().subscribe((m) => {
      this.dataSource.data = m;
    });
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }
}
