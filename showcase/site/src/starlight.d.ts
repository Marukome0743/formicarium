/// <reference types="@astrojs/starlight" />
// tsc checks Starlight's own .astro files where this site imports them, and
// Starlight keeps the types of its virtual modules to itself. Delete the
// declarations once it ships types for its components (withastro/starlight#4360).
declare module 'virtual:starlight/user-css';
declare module 'virtual:starlight/optional-css';
declare module 'virtual:starlight/components/*' {
  const Component: (props: Record<string, unknown>) => unknown;
  export default Component;
}
