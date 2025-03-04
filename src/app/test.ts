export const dumpComponentMetadata = (component: any) => {
  const constructor =
    component.constructor === Function ? component : component.constructor;
  const prototype = constructor.prototype;

  console.log('\n=== Component Metadata Dump ===\n');

  // Basic component info
  console.log('Component Name:', constructor.name);
  console.log('\n=== Own Properties ===');
  console.log(Object.getOwnPropertyNames(constructor));

  // Prototype properties
  console.log('\n=== Prototype Properties ===');
  console.log(Object.getOwnPropertyNames(prototype));

  // All property descriptors
  console.log('\n=== Property Descriptors ===');
  const descriptors = Object.getOwnPropertyDescriptors(constructor);
  console.log(descriptors);

  // Try different metadata approaches
  console.log('\n=== Reflect Metadata ===');
  console.log(
    'Standard propMetadata:',
    Reflect.getMetadata('propMetadata', constructor)
  );
  console.log(
    'Design:paramtypes:',
    Reflect.getMetadata('design:paramtypes', constructor)
  );
  console.log('Annotations:', Reflect.getMetadata('annotations', constructor));

  // Angular specific properties
  console.log('\n=== Angular Specific Properties ===');
  console.log('__annotations__:', constructor['__annotations__']);
  console.log('__prop__metadata__:', constructor['__prop__metadata__']);
  console.log('ɵcmp:', constructor['ɵcmp']);
  console.log('decorators:', constructor['decorators']);
  console.log('propDecorators:', constructor['propDecorators']);

  // Iterate through all properties and check for decorator metadata
  console.log('\n=== Property Level Metadata ===');
  Object.getOwnPropertyNames(prototype).forEach((prop) => {
    console.log(`\nProperty: ${prop}`);
    console.log(
      'design:type:',
      Reflect.getMetadata('design:type', prototype, prop)
    );
    console.log(
      'design:paramtypes:',
      Reflect.getMetadata('design:paramtypes', prototype, prop)
    );
    console.log(
      'design:returntype:',
      Reflect.getMetadata('design:returntype', prototype, prop)
    );
  });

  // Try to find any other metadata keys
  console.log('\n=== All Metadata Keys ===');
  console.log('Constructor level:', Reflect.getMetadataKeys(constructor));
  console.log('Prototype level:', Reflect.getMetadataKeys(prototype));

  // Dump the entire component object
  console.log('\n=== Full Component Object ===');
  try {
    console.log(
      JSON.stringify(
        component,
        (key, value) => {
          if (value instanceof Function) return value.toString();
          return value;
        },
        2
      )
    );
  } catch (e) {
    console.log('Could not stringify component:', e);
  }
};

export const getComponentMetadata = (component: any) => {
  // Get the component definition metadata
  const metadata = component.ɵcmp;

  return {
    name: component.name,
    selector: metadata.selectors?.[0]?.[0],
    inputs: metadata.inputs,
    standalone: metadata.standalone,
    // Add other metadata properties you need
  };
};
