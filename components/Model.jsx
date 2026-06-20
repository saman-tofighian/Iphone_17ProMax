import { OrbitControls, Stage, useGLTF } from '@react-three/drei';
import { useEffect } from 'react';
import * as THREE from 'three';

export default function Model({ color }) {
  const { scene } = useGLTF('/iphone.glb');

  useEffect(() => {
    try {
      const targetLayer =
        scene.children[0]?.children[0]?.children[0]?.children[0];

      if (!targetLayer || !targetLayer.children) return;
      const allowedIndexes = [1, 2, 6, 10];

      targetLayer.children.forEach((obj, index) => {
        if (!allowedIndexes.includes(index)) return;
        if (!obj.material) return;

        if (!obj.userData.clonedMaterial) {
          obj.material = obj.material.clone();
          obj.userData.clonedMaterial = true;
        }

        const mat = obj.material;

        const finalColor = new THREE.Color(color);

        if (index === 6) {
          finalColor.multiplyScalar(0.8);
        }

        mat.color.copy(finalColor);

        mat.metalness = 0.88;
        mat.roughness = index === 6 ? 0.45 : 0.28;

        if ('clearcoat' in mat) {
          mat.clearcoat = 1;
          mat.clearcoatRoughness = 0.08;
        }

        mat.needsUpdate = true;
      });
    } catch (error) {
      console.error(error);
    }
  }, [scene, color]);

  return (
    <>
      <OrbitControls
        enablePan={false}
        enableZoom
        minDistance={3.2}
        maxDistance={5.5}
        autoRotate
        autoRotateSpeed={0.4}
      />
      <Stage
        environment='warehouse'
        intensity={1.4}
        adjustCamera={false}
        shadows={{
          type: 'contact',
          opacity: 0.35,
          blur: 2,
        }}
      >
        <primitive object={scene} scale={0.8} />
      </Stage>
    </>
  );
}

useGLTF.preload('/iphone.glb');
