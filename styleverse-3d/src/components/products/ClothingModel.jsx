import { useEffect, useMemo } from 'react'
import { useGLTF } from '@react-three/drei'
import { Box3, Vector3 } from 'three'

import { getProductByModel } from '../../data/products'

export default function ClothingModel({
  model,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  height = 0.8,
  color = null,
  anchor = 'center',
  interactive = true,
}) {
  const { scene } = useGLTF(model)

  const {
    clonedScene,
    offset,
    scale,
    materials,
  } = useMemo(() => {
    const clonedScene = scene.clone(true)

    const materials = []

    function prepareMaterial(material) {
      const clonedMaterial = material.clone()

      if (color && clonedMaterial.color) {
        clonedMaterial.color.set(color)
      }

      if ('roughness' in clonedMaterial) {
        clonedMaterial.roughness = 0.95
      }

      if ('metalness' in clonedMaterial) {
        clonedMaterial.metalness = 0
      }

      materials.push(clonedMaterial)

      return clonedMaterial
    }

    clonedScene.traverse((child) => {
      if (!child.isMesh) return

      child.castShadow = true
      child.receiveShadow = true

      if (Array.isArray(child.material)) {
        child.material =
          child.material.map(prepareMaterial)
      } else if (child.material) {
        child.material =
          prepareMaterial(child.material)
      }
    })

    clonedScene.updateMatrixWorld(true)

    const box = new Box3().setFromObject(clonedScene)

    const size = box.getSize(new Vector3())
    const center = box.getCenter(new Vector3())

    const scale =
      height / Math.max(size.y, 0.001)

    const offset = [
      -center.x,
      anchor === 'top' ? -box.max.y : -center.y,
      -center.z,
    ]

    return {
      clonedScene,
      offset,
      scale,
      materials,
    }
  }, [scene, height, color, anchor])

  // Clean up cloned materials
  useEffect(() => {
    return () => {
      materials.forEach((material) => {
        material.dispose()
      })
    }
  }, [materials])

  // Identify the product and displayed colour
  const productData = useMemo(() => {
    const product = getProductByModel(model)

    if (!product || !interactive) {
      return null
    }

    const variant = product.colors.find(
      (item) => item.value === color
    )

    return {
      ...product,

      selectedColor: color,

      selectedColorName:
        variant?.name || 'Original',

      variantId:
        `${product.id}-${color || 'original'}`,
    }
  }, [model, color, interactive])

  return (
    <group
      position={position}
      rotation={rotation}
      userData={{
        isProduct: Boolean(productData),
        product: productData,
      }}
    >
      <group scale={scale}>
        <group position={offset}>
          <primitive object={clonedScene} />
        </group>
      </group>
    </group>
  )
}

useGLTF.preload('/models/clothing/tshirt.glb')
useGLTF.preload('/models/clothing/hoodie.glb')
useGLTF.preload('/models/clothing/shirt.glb')