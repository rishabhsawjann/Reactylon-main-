Universal Camera in Reactylon:

import React from 'react';
import { Vector3 } from '@babylonjs/core/Maths/math.vector';

const Content: React.FC = () => {
  return (
    <>
      <universalCamera
        name="universal"
        position={new Vector3(0, 0, -3)}
        target={Vector3.Zero()}
        onCreate={(camera) => camera.attachControl()}
      />
      <box name="box" options={{ size: 0.5 }} />
    </>
  );
};

export default Content;


Arc rotate camera in babylon:
Allows for orbiting around a target point. It’s ideal for showcasing 3D models and environments.

import React from 'react';
import { Tools } from '@babylonjs/core/Misc/tools';
import { Vector3 } from '@babylonjs/core/Maths/math.vector';

const Content: React.FC = () => {
  return (
    <>
      <arcRotateCamera
        name="arc-rotate"
        alpha={0}
        beta={Tools.ToRadians(70)}
        radius={2}
        target={new Vector3(0, 0, 0)}
        onCreate={(camera) => camera.attachControl()}
      />
      <box name="box" options={{ size: 0.5 }} />
    </>
  );
};

export default Content;


Follow Targert Camera;

import React, { useEffect, useRef } from 'react';
import type {
  FollowCamera as BabylonFollowCamera,
  Mesh,
} from '@babylonjs/core';
import { SolidParticleSystem } from '@babylonjs/core/Particles/solidParticleSystem';
import { Vector3 } from '@babylonjs/core/Maths/math.vector';
import { Color3 } from '@babylonjs/core/Maths/math.color';
import { useScene } from 'reactylon';

const Content: React.FC = () => {
  const scene = useScene();
  const boxRef = useRef<Mesh>(null);

  useEffect(() => {
    //create solid particle system of stationery grey boxes to show movement of box and camera
    const boxesSPS = new SolidParticleSystem('boxes', scene, {
      updatable: false,
    });

    //function to position of grey boxes
    const set_boxes = function (particle: { position: Vector3 }) {
      particle.position = new Vector3(
        -50 + Math.random() * 100,
        -50 + Math.random() * 100,
        -50 + Math.random() * 100
      );
    };
    //add 400 boxes
    boxesSPS.addShape(boxRef.current!, 400, { positionFunction: set_boxes });
    boxesSPS.buildMesh(); // mesh of boxes

    let alpha = 0;
    const orbit_radius = 20;

    const camera = scene.activeCamera as BabylonFollowCamera;
    camera.lockedTarget = boxRef.current;

    function rotation() {
      const box = boxRef.current!;

      if (box.position) {
        alpha += 0.01;
        box.position.y = orbit_radius * Math.sin(alpha);
        box.position.z = 10 * Math.sin(2 * alpha);

        camera.rotationOffset = (18 * alpha) % 360;
      }
    }

    scene.registerBeforeRender(rotation);
    return () => scene.unregisterBeforeRender(rotation);
  }, []);

  return (
    <>
      <followCamera
        name="follow"
        position={new Vector3(0, 10, -10)}
        radius={30}
        heightOffset={10}
        rotationOffset={10}
        cameraAcceleration={0.005}
        maxCameraSpeed={10}
        onCreate={(camera) => camera.attachControl()}
      />
      <box ref={boxRef} name="box" options={{ size: 1.25 }}>
        <standardMaterial name="material" emissiveColor={Color3.Red()} />
      </box>
    </>
  );
};

export default Content;


Device Orientation Camera:
It leverages the device’s sensors (typically on mobile devices) to control the camera’s orientation based on the physical orientation of the device.

import React from 'react';
import { Vector3 } from '@babylonjs/core/Maths/math.vector';

const Content: React.FC = () => {
  return (
    <>
      <deviceOrientationCamera
        name="device-orientation"
        position={new Vector3(0, 0, -1.5)}
        target={new Vector3(0, 0, 0)}
        onCreate={(camera) => camera.attachControl()}
      />
      <box name="box" options={{ size: 0.5 }} />
    </>
  );
};

export default Content;


Fly Camera
Designed for flight simulations or open-environment navigation where users can freely move and rotate the camera with no constraints. The FlyCamera allows movement through the following controls by default:

W/S (or Up/Down Arrow): Move forward and backward.
A/D (or Left/Right Arrow): Strafe left and right.
Q/E: Move up and down.
Mouse Movement: Controls the camera’s yaw (left/right rotation) and pitch (up/down rotation).


import { Tools } from '@babylonjs/core/Misc/tools';
import { Vector3 } from '@babylonjs/core/Maths/math.vector';

const Content: React.FC = () => {
  return (
    <>
      <flyCamera
        name="fly"
        position={new Vector3(0, 0, -5)}
        rollCorrect={10}
        bankedTurn
        bankedTurnLimit={Tools.ToRadians(90)}
        bankedTurnMultiplier={1}
        onCreate={(camera) => camera.attachControl()}
      />
      <box name="box" options={{ size: 0.5 }} />
    </>
  );
};

export default Content;


Lights
The lights are essentials elements used to illuminate 3D scenes. They play a crucial role in enhancing the visual experience by defining the spatial relationships between objects, establishing mood and ambiance, and simulating realistic lighting conditions that contribute to the overall depth and realism of the environment.

There are several types of lights. Here are the main ones:

1.Point Light

import React from 'react';
import { Color3 } from '@babylonjs/core/Maths/math.color';
import { Vector3 } from '@babylonjs/core/Maths/math.vector';

const Content: React.FC = () => {
  return (
    <>
      <sphere
        name="sphere-1"
        options={{ diameter: 0.2 }}
        position={new Vector3(-0.5, 0, 0)}
      />
      <sphere name="sphere-2" options={{ diameter: 0.2 }} />
      <sphere
        name="sphere-3"
        options={{ diameter: 0.2 }}
        position={new Vector3(0.5, 0, 0)}
      />
      <pointLight
        name="point"
        position={new Vector3(0, 1, 0)}
        diffuse={Color3.Red()}
        specular={Color3.Green()}
      />
    </>
  );
};

export default Content;


Directional Light:

import React from 'react';
import { Color3 } from '@babylonjs/core/Maths/math.color';
import { Vector3 } from '@babylonjs/core/Maths/math.vector';

const Content: React.FC = () => {
  return (
    <>
      <sphere
        name="sphere-1"
        options={{ diameter: 0.2 }}
        position={new Vector3(-0.5, 0, 0)}
      />
      <sphere name="sphere-2" options={{ diameter: 0.2 }} />
      <sphere
        name="sphere-3"
        options={{ diameter: 0.2 }}
        position={new Vector3(0.5, 0, 0)}
      />
      <pointLight
        name="point"
        position={new Vector3(0, 1, 0)}
        diffuse={Color3.Red()}
        specular={Color3.Green()}
      />
    </>
  );
};

export default Content;


Spot Light:


import { Vector3 } from '@babylonjs/core/Maths/math.vector';
import { Color3 } from '@babylonjs/core/Maths/math.color';
import { Tools } from '@babylonjs/core/Misc/tools';

const Content: React.FC = () => {
  return (
    <>
      <sphere
        name="sphere-1"
        options={{ diameter: 0.2 }}
        position={new Vector3(-0.5, 0, 0)}
      />
      <sphere name="sphere-2" options={{ diameter: 0.2 }} />
      <sphere
        name="sphere-3"
        options={{ diameter: 0.2 }}
        position={new Vector3(0.5, 0, 0)}
      />
      <spotLight
        name="spot"
        position={new Vector3(0, 1, 0)}
        direction={new Vector3(0, -1, 0)}
        angle={Tools.ToRadians(60)}
        exponent={10}
        diffuse={Color3.Red()}
        specular={Color3.Green()}
      />
    </>
  );
};

export default Content;


Hemispheric Light:


import { Vector3 } from '@babylonjs/core/Maths/math.vector';
import { Color3 } from '@babylonjs/core/Maths/math.color';

const Content: React.FC = () => {
  return (
    <>
      <sphere
        name="sphere-1"
        options={{ diameter: 0.2 }}
        position={new Vector3(-0.5, 0, 0)}
      />
      <sphere name="sphere-2" options={{ diameter: 0.2 }} />
      <sphere
        name="sphere-3"
        options={{ diameter: 0.2 }}
        position={new Vector3(0.5, 0, 0)}
      />
      <hemisphericLight
        name="hemispherical"
        direction={new Vector3(0, 1, 0)}
        diffuse={Color3.Red()}
        specular={Color3.Green()}
        groundColor={Color3.Blue()}
      />
    </>
  );
};

export default Content;


Set shapes in Reactylon:


Babylon.js provides a set of predefined geometric shapes that can be easily created and customized for your 3D scenes. These shapes include primitives like boxes, spheres, cylinders, toruses, planes, and more. Each shape comes with a variety of properties that allow for fine-tuning its dimensions, subdivisions, and appearance.

There are several types of predefined shapes. Here are the main ones:

Box
A 3D cube or rectangular cuboid. You can customize its width, height, and depth to create different sizes and proportions.

<box name='box' options={{ height: 0.4, width: 0.3, depth: 0.1 }} />


Tiled Box
A box mesh that allows each face to be subdivided into tiles, giving you more control over texturing and detail on each side. This is useful for cases where you need different textures or high-detail mapping on individual faces of the box.

<tiledBox
    name='tiled-box'
    options={{
        sideOrientation: Mesh.DOUBLESIDE,
        pattern: Mesh.FLIP_TILE,
        alignVertical: Mesh.TOP,
        alignHorizontal: Mesh.LEFT,
        width: 0.5,
        height: 0.3,
        depth: 0.3,
        tileSize: 0.1,
        tileWidth: 0.2,
    }}>
    <standardMaterial name='bricks'>
        <texture kind='diffuseTexture' url={`${process.env.NEXT_PUBLIC_BABYLON_ASSETS_URL}/environments/bricktile.jpg`}/>
    </standardMaterial>
</tiledBox>

Sphere:
Sphere
A perfectly round 3D object. It has customizable diameter and segments to adjust smoothness and detail.

<sphere name='sphere' options={{ diameter: 0.3 }} />z


Cylinder:
A cylinder with a circular base. You can set the height, diameter, top diameter, bottom diameter, and the number of tessellation segments for detail.

<cylinder name='cylinder' options={{ diameter: 0.2, height: 0.4 }} />

Cone:
A cone, essentially a cylinder with a top diameter of zero. You can customize the height, diameter, and tessellation.

<cylinder name='cone' options={{ diameterBottom: 0.2, diameterTop: 0, height: 0.4 }} />


Triangular Prism:
A 3-sided prism with a triangular cross-section. You can adjust its size and height for custom shapes.

<cylinder name='triangular prism' options={{ diameter: 0.2, tessellation: 3, height: 0.3 }} />


Capsule:
A capsule shape, which is a cylinder with hemispherical ends. Parameters include height, radius, and tessellation, ideal for character models and rounded objects.

<capsule name='capsule' options={{ height: 0.5, radius: 0.1 }} />


Plane:
A flat, 2D surface that extends infinitely in the X and Y directions but is often defined with specific width and height.

<plane name='plane' options={{ height: 0.3, width: 0.5, sideOrientation: Mesh.DOUBLESIDE }} />


Tiled Plane:
A plane subdivided into tiles. You can customize the number of tiles and their size to create detailed surfaces with more control over texturing and tiling effects.


<tiledPlane
    name='tiled plane'
    options={{
        sideOrientation: Mesh.DOUBLESIDE,
        frontUVs: new Vector4(0, 0, 0.5, 1),
        backUVs: new Vector4(0.5, 0, 1, 1),
        pattern: Mesh.FLIP_N_ROTATE_TILE,
        alignVertical: Mesh.CENTER,
        alignHorizontal: Mesh.CENTER,
        width: 0.5,
        height: 0.3,
        tileWidth: 0.5,
        tileHeight: 0.3,
    }}>
    <standardMaterial name='painting'>
        <texture kind='diffuseTexture' url={`${process.env.NEXT_PUBLIC_BABYLON_ASSETS_URL}/environments/tile1.jpg`} />
    </standardMaterial>
</tiledPlane>


Disc:

Disc
A flat, circular surface with customizable radius and tessellation for adjusting smoothness.

<disc name='disc' options={{ radius: 0.2, sideOrientation: Mesh.DOUBLESIDE }} />


Torus
A 3D doughnut-shaped object. Customize the diameter of the ring and the thickness of the tube, along with its tessellation for smoothness.

<torus name='torus' options={{ diameter: 0.3, thickness: 0.05 }} />


Torus Knot
A more complex, twisted shape that resembles a knotted torus. Parameters such as the radius, tube diameter, and the number of p and q values control its complexity.

<torusKnot name='torus-knot' options={{ radius: 0.2, tube: 0.025, radialSegments: 1024, p: 5, q: 2 }} />


Ground:
A large, flat surface used as the ground or terrain in a scene. You can adjust its width, height, and subdivisions for more detail or flatness.

<ground name='ground' options={{ width: 0.5, height: 0.3 }} />


Ground from HeightMap:

<groundFromHeightMap
    name='ground-from-heightmap'
    url={`${process.env.NEXT_PUBLIC_BABYLON_PLAYGROUND_URL}/textures/worldHeightMap.jpg`}
    options={{ width: 0.8, height: 0.8, subdivisions: 150, maxHeight: 0.1 }}>
    <standardMaterial name='ground'>
        <texture kind='diffuseTexture' url={`${process.env.NEXT_PUBLIC_BABYLON_PLAYGROUND_URL}/textures/earth.jpg`} />
    </standardMaterial>
</groundFromHeightMap>


Tiled Ground:

A ground mesh divided into tiles, providing more flexibility for creating terrains or floors with detailed sections. You can set the width, height, and number of subdivisions in both directions.

<tiledGround
    name='tiled-ground'
    options={{ xmin: -0.5, zmin: -0.5, xmax: 0.5, zmax: 0.5, subdivisions: { h: 8, w: 8} }}
    onCreate={mesh => {
        // needed variables to set subMeshes
        const verticesCount = mesh.getTotalVertices();
        const { w, h } = { h: 8, w: 8 };
        const tileIndicesLength = mesh.getIndices()!.length / (w * h);
        // set subMeshes of the tiled ground
        mesh.subMeshes = [];
        let base = 0;
        for (let row = 0; row < h; row++) {
            for (let col = 0; col < w; col++) {
                mesh.subMeshes.push(new SubMesh(row % 2 ^ col % 2, 0, verticesCount, base, tileIndicesLength, mesh));
                base += tileIndicesLength;
            }
        }
    }}>
    <multiMaterial name='multi-material'>
        <standardMaterial name='grass'>
            <texture kind='diffuseTexture' url={`${process.env.NEXT_PUBLIC_BABYLON_PLAYGROUND_URL}/textures/grass.png`} />
        </standardMaterial>
        <standardMaterial name='rock'>
            <texture kind='diffuseTexture' url={`${process.env.NEXT_PUBLIC_BABYLON_PLAYGROUND_URL}/textures/rock.png`} />
        </standardMaterial>
    </multiMaterial>
</tiledGround>


Text:
A mesh created from text, where each character is built as 3D geometry. You can define the text string, size, thickness, and customize the font style.


<text3D
    name='text'
    text='REACTYLON'
    fontData={kenneyFont}
    options={{
        size: 0.1,
        resolution: 64,
        depth: 0.05,
        perLetterFaceColors: index => {
            if (index < 5) {
                return [
                    Color4.FromColor3(Color3.Red()), // front
                    Color4.FromColor3(Color3.Black()), // inner
                    Color4.FromColor3(Color3.Yellow()), // back
                ];
            }
            return [];
        },
    }}
/>


Polymetric Meshes:
Parametric Meshes
In Babylon.js, parametric meshes are a powerful feature that allows for the creation of 3D objects based on mathematical parameters. These shapes are defined by specific inputs, enabling flexibility in geometry creation. There are several types of parametric meshes. Here are the main ones:

Lines
Lines are simple segments drawn between points in 3D space. They’re useful for wireframes, visualizing paths, or creating simple shapes like grids.


const createSpiralLines = () => {
    const myPoints = [];
    const deltaTheta = 0.1;
    const deltaY = 0.005;
    const radius = 1;
    let theta = 0;
    let Y = 0;
    for (let i = 0; i < 400; i++) {
        myPoints.push(new Vector3(radius * Math.cos(theta), Y, radius * Math.sin(theta)));
        theta += deltaTheta;
        Y += deltaY;
    }
    return myPoints;
};
 
// ...
 
<>
   <lines
       name='lines'
       options={{
           points: [new Vector3(-2, -1, 0), new Vector3(0, 1, 0), new Vector3(2, -1, 0), new Vector3(4, 1, 0)],
           colors: [new Color4(1, 0, 0, 1), new Color4(0, 1, 0, 1), new Color4(0, 0, 1, 1), new Color4(1, 1, 0, 1)],
       }}
   />
   <lines
       name='spiral-lines'
       options={{
           points: createSpiralLines(),
       }}
       position={new Vector3(0, 1.5, 0)}
   />
</>


Dashes Lines:
Similar to Lines, but the lines are dashed. You can control the dash size, gap size, and number of dashes, useful for visualizing paths or adding style to line drawings.

<dashedLines
    name='dashed-lines'
    options={{
        points: [new Vector3(-2, -1, 0), new Vector3(0, 1, 0), new Vector3(2, -1, 0), new Vector3(4, 1, 0)],
        dashSize: 1000, // lenght of a dash
        gapSize: 1000, // distance between two dashes
        dashNb: 150, // approximated number of dashes
    }}
    color={Color3.Yellow()}
/>


Line System:

Line System
The line system is used to create a series of connected or disconnected line segments in a single mesh. It’s useful for more complex wireframe shapes, 3D grid systems, or even creating abstract patterns using multiple lines.

<lineSystem
    name='line-system'
    options={{
        lines: [
            [new Vector3(-2, 0, 2), new Vector3(0, 0, 2)],
            [new Vector3(-2, 0, 0), new Vector3(-2, 2, 0), new Vector3(0, 2, 0)],
        ],
        colors: [
            [new Color4(1, 0, 0, 1), new Color4(1, 0, 0, 1)],
            [new Color4(0, 1, 0, 1), new Color4(0, 0, 1, 1), new Color4(1, 1, 0, 1)],
        ],
    }}
/>


Ribbon:

A ribbon is a surface created by connecting multiple paths of points. You can use it to create complex surfaces like fabric, terrain, or flowing water. It’s versatile for generating wavy or irregular shapes by defining multiple control paths.


 <>
    <ribbon
        name='ribbon'
        options={{
            pathArray: ribbonPoints,
            sideOrientation: Mesh.DOUBLESIDE,
        }}
    />
    {ribbonPoints.reduce((points, line, lineIndex) => {
        const currentPoints = line.map(({ x, y, z }, index) => {
            const color = ribbonLineColors[lineIndex];
            const text = `${x},${y},${z}`;
            return (
                <plane name={`vertex-${lineIndex}-${index}`} position={new Vector3(x, y, z)}>
                    <standardMaterial name={`vertex-material-${text}`} backFaceCulling={false} specularColor={Color3.Black()}>
                        <dynamicTexture name={`dynamic-texture-${index}`} kind='diffuseTexture' canvasOrSize={{width: 80, height: 80}} generateMipMaps hasAlpha onCreate={texture => {
                            texture.drawText(text, 0, 60, '20px Arial', color, 'transparent', true);
                        }} />
                    </standardMaterial>
                </plane>
            );
        });
        points.push(...currentPoints);
        return points;
    }, [] as Array<React.ReactNode>)}
</>



Tube:

A tube is created along a path defined by a series of points, allowing for flexible shape generation, such as pipes, cables, or curved paths. You can customize the radius, tessellation, and even cap the ends of the tube.


<tube
    name='tube'
    options={{
        path: [new Vector3(5.0, 0, 0.0), new Vector3(0, 1, 0.1), new Vector3(-4.0, 6, 0.2)],
        radius: 0.5,
        sideOrientation: Mesh.DOUBLESIDE,
    }}
    positionY={-3}
/>

Lathe:

The lathe shape is generated by rotating a 2D shape (defined by a path of points) around a central axis. It’s useful for creating objects like vases, bottles, or anything with rotational symmetry.

<lathe
    name='lathe'
    options={{
        shape: [new Vector3(0, 0, 0), new Vector3(2, 1, 0), new Vector3(1, 2, 0), new Vector3(2.5, 3, 0), new Vector3(0.75, 4, 0)],
    }}
    positionY={-2}
/>


Polygon
A polygon of any type, regular or irregular, convex or concave, is created in the horizontal xz plane.

<polygon3D
    name='polygon'
    options={{
        ...plygonOptions,
        sideOrientation: Mesh.DOUBLESIDE,
    }}
/>


Extrude Polygon
The extrusion is carried out down the vertical y axis from the polygon shape in the horizontal xz plane. It’s useful for creating walls, floors, or custom-shaped boxes with a polygonal base.

<extrudePolygon
    name='extrude-polygon'
    options={{
        ...plygonOptions,
        depth: 1,
        sideOrientation: Mesh.DOUBLESIDE,
    }}
/>


Poyhedra Shapes
In Babylon.js, polyhedra shapes are a set of 3D geometries composed of flat polygonal faces, typically used to create complex and mathematically precise models. Babylon.js provides several predefined polyhedra and options to create custom polyhedral shapes. These shapes are useful in various fields, including game development, simulations, and visualizations, due to their geometric symmetry and flexibility.

There are several types of polyhedra shapes. Here are the main ones:

Polyhedron
A flexible shape that allows you to create various polyhedra based on predefined types or custom vertices and faces. You can choose from shapes like the Tetrahedron, Cube, Octahedron, Dodecahedron, and Icosahedron, or define your own vertices and faces for custom polyhedra.

<>
   {new Array(10)
       .fill(null)
       .map((_polyhedron, index) => (
           <polyhedron
               key={index}
               name={`polyhedron-${index}`}
               position={new Vector3(-30 + 15 * (index % 5), 20 + -15 * Math.floor(index / 5), 0)}
               options={{ type: index, size: 3 }}
           />
       )
   )}
</>


Icosphere
A specialized polyhedron designed to resemble a sphere, created by subdividing the faces of a regular icosahedron (20 triangular faces).

<icoSphere name='icosphere' options={{ radius: 20, subdivisions: 16 }} />


A geodesic sphere is constructed from hexagons and pentagons, similar to a soccer ball or a geodesic dome. It’s a complex sphere approximation with a uniform distribution of faces.

<geodesic name='geodesic' options={{ size: 20, m: 3, n: 0 }} />


An advanced and more complex polyhedral shape that extends the geodesic structure, distributing polygons (hexagons and pentagons) more uniformly around a sphere.

<goldberg
    name='goldberg'
    options={{ size: 20, m: 10, n: 4 }}
    onPick={evt => {
        const facetId = evt.additionalData.faceId;
        const f = getFaceNbFromFacetId(facetId);
        const goldberg = evt.meshUnderPointer as GoldbergMesh;
        goldberg.setGoldbergFaceColors([[f, f, new Color4(1, 0, 0, 1)]]);
    }}
/>



Custom Meshes
A custom mesh is essentially a mesh whose geometry is explicitly defined by specifying its vertices (points in 3D space), indices (defining how vertices are connected to form faces), normals (which affect lighting and shading), UV mapping (for textures), and sometimes colors.

<mesh
    name='mesh'
    onCreate={mesh => {
        const vertexData = new VertexData();
        vertexData.positions = [-5, 2, -3, -7, -2, -3, -3, -2, -3, 5, 2, 3, 7, -2, 3, 3, -2, 3];
        vertexData.indices = [0, 1, 2, 3, 4, 5];
        vertexData.applyToMesh(mesh);
    }}>
    <standardMaterial name='material' wireframe />
</mesh>



Position:

Position
In order to fully understand all the ways to locate a mesh in the scene we need to know about frames of reference. When creating a world in a scene we are using a frame of reference in the World Space. In Babylon.js world space there are two horizontal axes, x and z, and a vertical y axis in a left handed system. Each mesh in the scene also has its own Local Space. Meshes are created with their local space origin at the world space origin and with their local space x, y and z axes aligned with the x, y and z axes of the world space.

Locate a mesh (rotation doesn’t matter)
Consider a mesh with its local origin in world space at (-1, 2, 1), that is mesh.position is at (-1, 2, 1); Babylon.js has a number of ways to reset the location a mesh. These are listed in the code below. The comments show the location of the local origin of the mesh in world space after each way has been applied. The following are true for a mesh whether it has been rotated or not.

mesh.position = new Vector3(2, 3, 4);//(2, 3, 4)
mesh.position.addInPlace(new Vector3(2, 3, 4)); //(-1 + 2, 2 + 3, 1 + 4) = (1, 5, 5)
mesh.translate(new BABYLON.Vector3(2, 3, 4), 1, BABYLON.Space.WORLD); //(-1 + 2, 2 + 3, 1 + 4) = (1, 5, 5)


mesh.position.x = 2; //(2, 2, 1)
mesh.position.y = 3; //(2, 3, 1)
mesh.position.z = 4; //(2, 3, 4)


mesh.position.x += 2; //(-1 + 2, 2, 1) = (1, 2, 1)
mesh.position.y += 3; //(1, 2 + 3, 1) = (1, 5, 1)
mesh.position.z += 4; //(1, 5, 1 + 4) = (1, 5, 5)



Locate a mesh (rotation matters)
In Babylon.js, a mesh’s position is often calculated relative to its current rotation. When you apply transformations (such as moving the mesh forward or backward), the direction it moves in depends on how it is oriented. For example, if a mesh has been rotated to face a certain direction, moving it “forward” might no longer mean along the world’s Z-axis (which is usually forward in Babylon.js) but rather in the direction the mesh is facing due to its rotation. Thus, you can’t accurately calculate or predict a mesh’s new position from these methods without knowing how the mesh is rotated. If you move a mesh in local space (relative to its own orientation), its position will be influenced by both its translation and its rotation. For example:

if a mesh is not rotated, moving it along the Z-axis would move it forward in the scene.
if the mesh is rotated, the same movement along the Z-axis might move it in an entirely different direction based on its current orientation.
Using the following methods the resulting position depends on the orientation of the mesh. It is not possible to give a resulting position without knowing the rotation of the mesh.

mesh.translate(new BABYLON.Vector3(2, 3, 4), 1, BABYLON.Space.LOCAL);
mesh.setPositionWithLocalVector(new BABYLON.Vector3(2, 3, 4));
mesh.locallyTranslate(new BABYLON.Vector3(2, 3. 4));



Rotation
In Babylon.js, the rotation of a mesh defines its orientation in 3D space, determining how the mesh is turned or angled along the X, Y, and Z axes. By modifying a mesh’s rotation, you can control the direction it faces and how it appears within the scene. Each axis corresponds to a particular rotation:

X-axis rotation tilts the mesh forward or backward.
Y-axis rotation turns the mesh left or right (around its vertical axis).
Z-axis rotation rolls the mesh from side to side (like a wheel turning).
Rotation Vectors and Angles
Rotation in Babylon.js is typically handled with Euler angles or quaternions, depending on your use case. Euler angles are expressed as three separate values corresponding to rotations around the X, Y, and Z axes, while quaternions are a more complex mathematical approach that avoids problems like gimbal lock.

Euler Angles
Euler angles represent rotation as three distinct angles: pitch (X), yaw (Y), and roll (Z). These angles are typically used when rotating an object around the X, Y, or Z axes individually, but combining them can lead to complex behaviors like gimbal lock.

Quaternions
A quaternion is a mathematical construct that avoids gimbal lock by representing 3D rotation in a four-dimensional space. Babylon.js can use quaternions internally to handle rotations more smoothly, especially when combining multiple rotations.

Rotations Modes
In Babylon.js, rotation modes determine how an object’s rotation is applied, and which coordinate system (local or world) the rotation is relative to. These modes provide flexibility in controlling how an object rotates within a scene. The two primary rotation modes are Local Rotation and World Rotation.

Local Rotation
Local rotation refers to the rotation of an object relative to its own local coordinate system. This means that the object rotates around its own axes (X, Y, Z) rather than the global scene axes.

Local Axes: Each object in a 3D scene has its own set of axes (local axes), and these axes are typically oriented with respect to the object’s geometry and transformations. For example, an object might have a local X-axis that runs along its length, a local Y-axis that runs upwards, and a local Z-axis that runs forward.

What happens during Local Rotation? When you apply local rotation to an object, the rotation occurs with respect to the object’s own axes, independent of the scene’s global axes. If the object is rotated, its local axes will also rotate, which can affect subsequent transformations.

World Rotation
World rotation, on the other hand, applies rotation relative to the world’s (global) coordinate system, or the scene’s axes. This means that the object rotates around the global X, Y, and Z axes of the scene, which are fixed and unaffected by the object’s own rotation.

Global Axes: The global coordinate system is fixed, meaning the world’s axes (X, Y, and Z) do not change based on the object’s position or orientation in the scene. For instance, rotating an object around the global Y-axis will always affect its position in the same way, regardless of the object’s previous rotation.

What happens during World Rotation? When you apply world rotation, the object rotates relative to the world’s axes, and its rotation does not depend on its local orientation. For example, if you rotate an object around the global Y-axis, the object rotates in the scene without any consideration for its current orientation in the local coordinate system.


Coordinate Transformation:


Coordinate Transformation
The first step in understanding coordinate transformation Babylon.js is to understand how the data describing a mesh is stored. The positions of each vertex is kept in an array of coordinates in the local space of the mesh. Each transformation applied to the mesh is stored in a matrix called the World Matrix. For each rendered frame the current World Matrix is used on the local space vertex data to obtain the world data for the mesh. Except for exceptional circumstance such as baking a transformation or a user updating it, the mesh vertex data remains unchanged.

When you want one mesh, mesh_C, to locate in the frame of reference of another mesh, mesh_P, using coordinate transformation you use the transformCoordinates function to apply the world matrix of mesh_P to the required position.

For example take a box, a cube of size 1. In the local space of the box the center of the top face is at (0, 0.5, 0). We want a red sphere to be located at the center of the bottom face of the box at this position.

useEffect(() => {
    new AxesViewer(scene, 1);
    const matrix = boxRef.current!.computeWorldMatrix?.(true) as Matrix; // force calculation of world matrix
    const local_pos = new Vector3(0, -0.5, 0); //bottom middle of box relative to box
    const global_pos = Vector3.TransformCoordinates(local_pos, matrix); //calculate world position
    sphereRef.current!.position = global_pos; //position sphere relative to world
}, []);
 
// ...
 
<>
    <box ref={boxRef} name='box' position={new Vector3(1,2,3)} rotationY={Tools.ToRadians(45)} />
    <sphere ref={sphereRef} name='sphere' options={{ diameter: 0.5 }}>
        <standardMaterial name='sphere-material' diffuseColor={Color3.Red()} />
    </sphere>
</>



Pivot
The pivot point of a mesh is the point around which transformations (especially rotation and scaling) occur. By default, Babylon.js uses the mesh’s center as its pivot point, but this isn’t always ideal for every object or situation.

The pivot point of a mesh is the point around which transformations (especially rotation and scaling) occur. By default, Babylon.js uses the mesh’s center as its pivot point, but this isn’t always ideal for every object or situation.

const scene = useScene();
 
useEffect(() => {
    new AxesViewer(scene, 3);
    let angle = 0;
    boxRef.current!.setPivotPoint(new Vector3(-1, -1, -1));
    function rotation() {
        boxRef.current!.rotation.y = angle;
        angle += 0.01;
    }
    scene.registerBeforeRender(rotation);
    return () => scene.unregisterBeforeRender(rotation);
}, []);
 
// ...
 
<>
    <box ref={boxRef} name='box' options={{ size: 2 }} position={new Vector3(-1,-1,-1)}>
        <standardMaterial name='box-material' wireframe />
        <sphere name='local-origin' options={{ diameter: 0.5 }} >
            <standardMaterial name='pivot-material' diffuseColor={Color3.Yellow()} />
        </sphere>
        <sphere name='pivot' options={{ diameter: 0.5 }} position={new Vector3(-1,-1,-1)}>
            <standardMaterial name='pivot-material' diffuseColor={Color3.Red()} />
        </sphere>
    </box>
</>


Copies,Clone and Instances:

