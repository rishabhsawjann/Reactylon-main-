/// <reference types="react" />

import type { Vector3, Color3 } from '@babylonjs/core';

declare namespace JSX {
  interface IntrinsicElements {
    // Meshes
    box: any;
    sphere: any;
    plane: any;
    ground: any;
    cylinder: any;
    torus: any;
    torusKnot: any;
    // Materials
    standardMaterial: any;
    // Lights
    hemisphericLight: any;
    directionalLight: any;
    pointLight: any;
    spotLight: any;
    // Camera
    arcRotateCamera: any;
    freeCamera: any;
    // And other Reactylon elements
    [elemName: string]: any;
  }
}

