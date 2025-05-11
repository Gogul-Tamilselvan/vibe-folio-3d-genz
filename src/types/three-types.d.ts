
import { ReactThreeFiber } from '@react-three/fiber'
import { OrbitControls, Sphere, MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'

declare global {
  namespace JSX {
    interface IntrinsicElements {
      ambientLight: ReactThreeFiber.Object3DNode<THREE.AmbientLight, typeof THREE.AmbientLight>
      directionalLight: ReactThreeFiber.Object3DNode<THREE.DirectionalLight, typeof THREE.DirectionalLight>
      group: ReactThreeFiber.Object3DNode<THREE.Group, typeof THREE.Group>
      orbitControls: ReactThreeFiber.Object3DNode<
        // @ts-ignore
        OrbitControls,
        // @ts-ignore
        typeof OrbitControls
      >
      sphere: ReactThreeFiber.Object3DNode<
        // @ts-ignore
        Sphere,
        // @ts-ignore
        typeof Sphere
      >
      meshDistortMaterial: ReactThreeFiber.Object3DNode<
        // @ts-ignore
        MeshDistortMaterial,
        // @ts-ignore
        typeof MeshDistortMaterial
      >
    }
  }
}
