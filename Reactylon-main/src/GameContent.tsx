import React, { useEffect, useMemo } from 'react';
import type { ArcRotateCamera } from '@babylonjs/core';
import { Vector3 } from '@babylonjs/core';
import { Color3 } from '@babylonjs/core/Maths/math.color';
import { Tools } from '@babylonjs/core/Misc/tools';
import { useScene } from 'reactylon';

interface GameContentProps {
  onScoreChange: (score: number) => void;
}

const GameContent: React.FC<GameContentProps> = () => {
  const scene = useScene();

  // Initialize camera position - slightly below angle, more towards horizon
  useEffect(() => {
    if (scene.activeCamera) {
      const camera = scene.activeCamera as ArcRotateCamera;
      camera.beta = Tools.ToRadians(65); // Lower angle, more towards horizon
      camera.alpha = Tools.ToRadians(0); // Looking straight along the platform path
      camera.radius = 15; // Distance to see both platforms clearly
      camera.target = new Vector3(0, 0, 0); // Focus on center between platforms
      camera.lowerBetaLimit = Tools.ToRadians(10); // Prevent going too high
      camera.upperBetaLimit = Tools.ToRadians(80); // Prevent going too low
    }
  }, [scene]);

  // Platform dimensions - different sizes for each platform
  const platform1Width = 7;
  const platform1Depth = 7;
  //const platform2Width = 5;
  //const platform2Depth = 2.5;
  const platformHeight = 0.1;
  const gapWidth = 5; // Increased gap between platforms
  const platformY = 0.25;

  // Calculate positions for two platforms with gap
  // Platform 1 is the first one (closer to camera), Platform 2 is further
  // Positions are independent of platform sizes - just use fixed offsets
  const platform1X = gapWidth / 2;  // First platform (closer)
  //const platform2X = -gapWidth / 2; // Second platform (further)

  // Brick dimensions and positioning
  const brickWidth = 0.1;
  const brickHeight = 0.1;
  const brickDepth = 0.2;
  const numberOfBricks = 20;
  const topOfPlatform = platformY + platformHeight / 2; // Top surface of platform
  const brickY = topOfPlatform + brickHeight / 2; // Center Y position of bricks
  
  // Generate random positions for bricks within platform bounds
  // Platform dimensions: width extends along X-axis, depth extends along Z-axis
  const brickPositions = useMemo(() => {
    const positions = [];
    // Calculate bounds once
    // X-axis: platform center ± half width
    const minX = platform1X - platform1Width / 2 + brickWidth / 2;
    const maxX = platform1X + platform1Width / 2 - brickWidth / 2;
    // Z-axis: ± half depth
    const minZ = -platform1Depth / 2 + brickDepth / 2;
    const maxZ = platform1Depth / 2 - brickDepth / 2;
    
    for (let i = 0; i < numberOfBricks; i++) {
      // Calculate random X position (along platform width)
      const randomX = minX + Math.random() * (maxX - minX);
      
      // Calculate random Z position (along platform depth)
      const randomZ = minZ + Math.random() * (maxZ - minZ);
      
      positions.push({ x: randomX, z: randomZ });
    }
    
    return positions;
  }, [numberOfBricks, platform1X, platform1Depth, platform1Width, brickDepth, brickWidth]);

  return (
    <>
      {/* Ground plane */}
      <ground 
        name="ground" 
        options={{ width: 10, height: 10 }} 
        position={new Vector3(0, 0, 0)}
      >
        <standardMaterial 
          name="groundMaterial" 
          diffuseColor={new Color3(0.3, 0.3, 0.3)}
        />
      </ground>

      {/* Platform 1 - First (closer to camera) */}
      <box 
        name="platform1" 
        options={{ 
          width: platform1Width, 
          height: platformHeight, 
          depth: platform1Depth 
        }} 
        position={new Vector3(platform1X, platformY, 0)}
      >
        <standardMaterial 
          name="platform1Material" 
          diffuseColor={new Color3(0.4, 0.7, 0.4)}
          emissiveColor={new Color3(0.1, 0.2, 0.1)}
        />
      </box>

      {/* Platform 2 - Second (further from camera)
      <box 
        name="platform2" 
        options={{ 
          width: platform2Width, 
          height: platformHeight, 
          depth: platform2Depth 
        }} 
        position={new Vector3(platform2X, platformY, 0)}
        rotationY={Tools.ToRadians(90)}
      >
        <standardMaterial 
          name="platform2Material" 
          diffuseColor={new Color3(0.4, 0.7, 0.4)}
          emissiveColor={new Color3(0.1, 0.2, 0.1)}
        />
      </box> */}

      {/* Bricks on Platform 1 - Random positions */}
      {brickPositions.map((pos, index) => (
        <box
          key={`brick-${index}`}
          name={`brick-${index}`}
          options={{
            width: brickWidth,
            height: brickHeight,
            depth: brickDepth
          }}
          position={new Vector3(pos.x, brickY, pos.z)}
        >
          <standardMaterial
            name={`brickMaterial-${index}`}
            diffuseColor={new Color3(0.7, 0.3, 0.2)}
            emissiveColor={new Color3(0.05, 0.02, 0.01)}
          />
        </box>
      ))}

      {/* Light source */}
      <hemisphericLight 
        name="light" 
        direction={new Vector3(0, 1, 0)} 
        intensity={0.8}
      />
    </>
  );
};

export default GameContent;
