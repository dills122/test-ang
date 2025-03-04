import { Directive, Host, Inject, OnInit, Optional } from '@angular/core';
import { CONTENTFUL } from './injector-token';

@Directive({
  selector: '[contentful]',
  standalone: false,
})
export class ContentfulDirective implements OnInit {
  constructor(@Host() @Inject(CONTENTFUL) private hostComponent: any) {}

  ngOnInit(): void {
    console.log(`HOST COMP -- ${!!this.hostComponent}`);
    console.log(`inputThree -- ${this.hostComponent.inputThree}`);
  }
}
