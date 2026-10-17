import { useFrame } from '@react-three/fiber'
import { useLayoutEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const LAYER_X = [-2.4, -1.2, 0, 1.2, 2.4]
const PULSE_COUNT = 3

function createNetwork(isMobile, quality) {
  const layerCount = isMobile || quality === 'low' ? 4 : 5
  const nodesPerLayer = isMobile ? 6 : quality === 'low' ? 9 : 12
  const nodes = []
  const layers = []

  for (let layer = 0; layer < layerCount; layer += 1) {
    const layerNodes = []
    const layerOffset = (layer % 2) * 0.14

    for (let index = 0; index < nodesPerLayer; index += 1) {
      const normalized = index / (nodesPerLayer - 1) - 0.5
      const position = new THREE.Vector3(
        LAYER_X[layer] + layerOffset,
        normalized * 3.05 + Math.sin(index * 2.1 + layer) * 0.12,
        Math.cos(index * 1.7 + layer * 0.8) * 0.62 + (layer % 2) * 0.18
      )
      layerNodes.push(nodes.length)
      nodes.push(position)
    }

    layers.push(layerNodes)
  }

  const edges = []
  for (let layer = 0; layer < layers.length - 1; layer += 1) {
    for (const from of layers[layer]) {
      for (const to of layers[layer + 1]) {
        edges.push([from, to])
      }
    }
  }

  return { nodes, edges }
}

function createEdgeGeometry(nodes, edges) {
  const positions = new Float32Array(edges.length * 6)

  edges.forEach(([from, to], index) => {
    const offset = index * 6
    positions.set(nodes[from].toArray(), offset)
    positions.set(nodes[to].toArray(), offset + 3)
  })

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  return geometry
}

export function NeuralNetwork({ isMobile, quality }) {
  const networkRef = useRef()
  const nodesRef = useRef()
  const pulseRef = useRef()
  const reducedMotion = useReducedMotion()
  const pulseState = useRef([
    { edge: 3, progress: 0.12, speed: 0.055 },
    { edge: 29, progress: 0.56, speed: 0.043 },
    { edge: 67, progress: 0.81, speed: 0.035 },
  ])
  const scratch = useMemo(() => new THREE.Object3D(), [])
  const network = useMemo(
    () => createNetwork(isMobile, quality),
    [isMobile, quality]
  )
  const edgeGeometry = useMemo(
    () => createEdgeGeometry(network.nodes, network.edges),
    [network]
  )

  useLayoutEffect(() => {
    network.nodes.forEach((position, index) => {
      scratch.position.copy(position)
      scratch.updateMatrix()
      nodesRef.current?.setMatrixAt(index, scratch.matrix)
    })
    if (nodesRef.current) nodesRef.current.instanceMatrix.needsUpdate = true
  }, [network.nodes, scratch])

  useFrame((_, delta) => {
    if (!networkRef.current) return

    if (!reducedMotion) {
      networkRef.current.rotation.y += delta * 0.055
      networkRef.current.rotation.z += delta * 0.018
    }

    if (!pulseRef.current || reducedMotion) return

    pulseState.current.forEach((pulse, index) => {
      const edge = network.edges[pulse.edge % network.edges.length]
      const from = network.nodes[edge[0]]
      const to = network.nodes[edge[1]]
      pulse.progress = (pulse.progress + delta * pulse.speed) % 1
      scratch.position.lerpVectors(from, to, pulse.progress)
      scratch.scale.setScalar(1)
      scratch.updateMatrix()
      pulseRef.current.setMatrixAt(index, scratch.matrix)
    })
    pulseRef.current.instanceMatrix.needsUpdate = true
  })

  return (
    <group ref={networkRef} rotation={[0.48, -0.52, -0.28]} scale={0.92}>
      <lineSegments geometry={edgeGeometry}>
        <lineBasicMaterial color="#e8e4d8" transparent opacity={0.28} />
      </lineSegments>

      <instancedMesh ref={nodesRef} args={[undefined, undefined, network.nodes.length]}>
        <sphereGeometry args={[0.075, 8, 8]} />
        <meshStandardMaterial
          color="#e8e4d8"
          emissive="#b9b3a5"
          emissiveIntensity={0.18}
          roughness={0.78}
          metalness={0}
        />
      </instancedMesh>

      <instancedMesh ref={pulseRef} args={[undefined, undefined, PULSE_COUNT]}>
        <sphereGeometry args={[0.12, 8, 8]} />
        <meshBasicMaterial color="#fffaf0" />
      </instancedMesh>
    </group>
  )
}
