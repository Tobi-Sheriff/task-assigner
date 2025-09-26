import { Component, OnInit } from '@angular/core';
import { MessengerService } from 'src/app/services/messenger.service';
import { Subscription } from 'rxjs';
import { User } from 'src/app/models/user';

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.css']
})
export class UserComponent implements OnInit {

  user: User = new User('');
  userIsSelected = false;
  private subscriptions: Subscription[] = [];

  constructor(private msg: MessengerService) { }

  ngOnInit(): void {
    this.subscriptions.push(
      this.msg.getUserDetails().subscribe((user) => {
        this.user = { ...user };
        this.userIsSelected = true;
      })
    )
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }
}