'use client';

import {
  Center,
  ContactShadows,
  Environment,
  Lightformer,
  useAnimations,
  useGLTF,
} from '@react-three/drei';
import { Canvas, useFrame } from '@react-three/fiber';
import { Suspense, useEffect, useMemo, useRef } from 'react';
import type { MotionValue } from 'motion/react';
import type { Group } from 'three';

import type { SimpleScrollModel } from '@/data/simple-scroll-stories';

interface ScrollSceneProps {
  progress: MotionValue<number>;
  reducedMotion: boolean;
  model: SimpleScrollModel;
}

function interpolate(keys: [number, number][], progress: number) {
  for (let index = 1; index < keys.length; index += 1) {
    const [nextProgress, nextValue] = keys[index];
    const [previousProgress, previousValue] = keys[index - 1];

    if (progress <= nextProgress) {
      const amount = (progress - previousProgress) / (nextProgress - previousProgress || 1);
      const eased = amount * amount * (3 - 2 * amount);
      return previousValue + (nextValue - previousValue) * eased;
    }
  }

  return keys[keys.length - 1][1];
}

function ScrollModel({ progress, reducedMotion, model }: ScrollSceneProps) {
  const groupRef = useRef<Group>(null);
  const { scene, animations } = useGLTF(model.path);
  const { actions } = useAnimations(animations, groupRef);
  const modelScene = useMemo(() => {
    if (!model.hiddenObjects?.length) return scene;

    const clonedScene = scene.clone(true);
    model.hiddenObjects.forEach((name) => {
      clonedScene.getObjectByName(name)?.removeFromParent();
    });
    return clonedScene;
  }, [model.hiddenObjects, scene]);

  useEffect(() => {
    const firstAnimation = animations[0];
    if (!firstAnimation) return;

    const action = actions[firstAnimation.name];
    action?.reset().fadeIn(0.5).play();

    return () => {
      action?.fadeOut(0.5);
    };
  }, [actions, animations]);

  useFrame((_, delta) => {
    const group = groupRef.current;
    if (!group) return;

    const currentProgress = reducedMotion ? 0.5 : progress.get();
    const targetRotationY = model.rotation[1] - 0.6 + currentProgress * Math.PI * 1.8;
    const targetRotationX = model.rotation[0] + 0.12 - currentProgress * 0.28;
    const targetRotationZ = model.rotation[2];
    const targetScale =
      interpolate(
        [
          [0, 1.35],
          [0.25, 1.75],
          [0.55, 1.45],
          [1, 1.7],
        ],
        currentProgress,
      ) * model.scale;
    const targetX = interpolate(
      [
        [0, 0],
        [0.25, 1.55],
        [0.55, -1.55],
        [0.82, 1.15],
        [1, 0],
      ],
      currentProgress,
    );
    const targetY = interpolate(
      [
        [0, 0.35],
        [0.35, -0.15],
        [0.68, 0.35],
        [1, 0.1],
      ],
      currentProgress,
    );
    const follow = Math.min(1, delta * 4);

    group.rotation.y += (targetRotationY - group.rotation.y) * follow;
    group.rotation.x += (targetRotationX - group.rotation.x) * follow;
    group.position.x += (model.position[0] + targetX - group.position.x) * follow;
    group.position.y += (model.position[1] + targetY - group.position.y) * follow;
    group.position.z += (model.position[2] - group.position.z) * follow;
    group.scale.setScalar(group.scale.x + (targetScale - group.scale.x) * follow);
    group.rotation.z += (targetRotationZ - group.rotation.z) * follow;
  });

  return (
    <group ref={groupRef}>
      <Center>
        <primitive object={modelScene} />
      </Center>
    </group>
  );
}

export default function SimpleScroll3DCanvas({ progress, reducedMotion, model }: ScrollSceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 0.4, 14], fov: 30 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      fallback={
        <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
          3D preview unavailable
        </div>
      }
    >
      <ambientLight intensity={0.65} />
      <directionalLight position={[4, 6, 5]} intensity={2.2} />
      <directionalLight position={[-5, 2, -4]} intensity={1.1} color="#ffe2c4" />
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={3} position={[0, 4, -6]} scale={[10, 3, 1]} />
        <Lightformer form="rect" intensity={1.2} position={[-6, 1, 2]} scale={[3, 8, 1]} />
      </Environment>
      <Suspense fallback={null}>
        <ScrollModel progress={progress} reducedMotion={reducedMotion} model={model} />
      </Suspense>
      <ContactShadows position={[0, -2.6, 0]} opacity={0.35} scale={12} blur={2.8} far={5} />
    </Canvas>
  );
}
