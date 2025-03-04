import { Component, Input } from '@angular/core';
import { ContentfulBase } from '../../contentful/base';
import { addContentfulProvider } from '../../contentful/provider';
import { ContentfulComponent } from '../../contentful/decorator';

@Component({
  selector: 'app-test-meta',
  standalone: false,
  template: ` <div>Hello Meta</div> `,
  providers: [addContentfulProvider(TestMetaComponent)],
})
// @ContentfulComponent()
export class TestMetaComponent extends ContentfulBase {
  @Input() inputOne: string | undefined;
  @Input() inputTwo: string | undefined;
  inputThree = 3;

  logMetadata() {
    const metadata = this.getComponentsMetaData();
    console.log(metadata);
  }
}
