import {Component} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {SideBarComponent} from './components/side-bar/side-bar.component';
import {ToastrModule} from 'ngx-toastr';

@Component({
  imports: [RouterOutlet, SideBarComponent, ToastrModule],
  selector: 'app-root',
  styleUrl: './app.component.css',
  templateUrl: './app.component.html'
})
export class AppComponent {
  collapsed = false;

  toggleCollapsed(collapsed: boolean) {
    this.collapsed = collapsed;
  }
}
