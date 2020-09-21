import {
  Component,
  OnInit,
  ViewEncapsulation,
  Input,
  ChangeDetectionStrategy,
  ViewChild,
  AfterViewInit,
  Output,
  EventEmitter,
} from '@angular/core';
import { NgsRevealConfig } from 'ngx-scrollreveal';
import { NgxSpinnerService } from 'ngx-spinner';
import { IRatioLiveItem } from '@app/home/models/ratioLiveItems.model';
import { IUser } from '@app/user/user.model';

@Component({
  selector: 'profile-page',
  templateUrl: './profile.component.html',
  providers: [NgsRevealConfig],
})
export class ProfileComponent implements OnInit {
  user: IUser = {
    fullName: 'Safwat Ghannoum',
    businessName: 'Mobility Intel',
  };

  constructor(revealConfig: NgsRevealConfig, private spinner: NgxSpinnerService) {
    revealConfig.duration = 5000;
    revealConfig.easing = 'cubic-bezier(0.645, 0.045, 0.355, 1)';
  }

  loaded: boolean = true;

  ngOnInit() {}
}
