import { Component, OnInit } from '@angular/core';
import { ApiService } from 'src/app/services/api.service';
import { User } from 'src/app/models/user';
import { MessengerService } from 'src/app/services/messenger.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css']
})
export class UserListComponent implements OnInit {
  productsPerPage = 1;

  private subscriptions: Subscription[] = [];
  users: User[] = [];

  constructor(private api: ApiService, private msg: MessengerService) { }

  ngOnInit(): void {
    this.subscriptions.push(
      this.api.getUsers().subscribe((users: User[]) => {
        this.users = users;
      })
    )
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }

  onClickUser = (user: User) => {
    this.msg.sendUserDetails(user)
  }
}