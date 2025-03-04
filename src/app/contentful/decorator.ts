import { Component, Type } from '@angular/core';
import { addContentfulProvider } from './provider'; // Your existing utility function

export function ContentfulComponent(): ClassDecorator {
  return function (target: any) {
    const originalComponent = target;

    // Extend the component with modified metadata
    const newComponent = class extends originalComponent {};

    // Get the existing component metadata
    const annotations =
      Reflect.getMetadata('annotations', originalComponent) || [];

    // Modify metadata to include the providers
    const updatedAnnotations = annotations.map((metadata: any) => {
      if (metadata.providers) {
        return {
          ...metadata,
          providers: [
            ...metadata.providers,
            addContentfulProvider(newComponent),
          ],
        };
      }
      return {
        ...metadata,
        providers: [addContentfulProvider(newComponent)],
      };
    });

    // Update the metadata on the new component
    Reflect.defineMetadata('annotations', updatedAnnotations, newComponent);

    return newComponent as any;
  };
}
