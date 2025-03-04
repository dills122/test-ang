import { reflectComponentType, Type } from '@angular/core';

export abstract class ContentfulBase {
  getComponentsMetaData() {
    // Get the constructor of the extending class
    const componentType = this.constructor as Type<any>;
    const metadata = reflectComponentType(componentType);

    if (metadata) {
      return {
        inputs: metadata.inputs,
        outputs: metadata.outputs,
        selector: metadata.selector,
        standalone: metadata.isStandalone,
        // Add any other metadata properties you need
      };
    }

    return null;
  }
}
