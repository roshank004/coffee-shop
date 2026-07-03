import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { useEffect, useRef } from 'react';

export const CoffeeExperienceScene = () => {
  const coffeeGroupRef = useRef();
  const beanGroupRef = useRef();
  const steamGroupRef = useRef();
  const energyGroup = useRef();
  const beanPileRef = useRef();

  useEffect(() => {
    // 能量粒子效果 - 模拟咖啡香气分子
    for (let i = 0; i < 80; i++) {
      const energy = new THREE.Mesh(
        new THREE.SphereGeometry(0.008, 6, 6),
        new THREE.MeshBasicMaterial({
          color: 0xff6b35,
          transparent: true,
          opacity: 0.8
        })
      );
      energy.position.set(
        (Math.random() - 0.5) * 6,
        (Math.random() - 0.5) * 3,
        (Math.random() - 0.5) * 6
      );
      energy.userData = {
        velocity: new THREE.Vector3(
          (Math.random() - 0.5) * 0.03,
          (Math.random() - 0.5) * 0.03,
          (Math.random() - 0.5) * 0.03
        ),
        life: 1.0,
        decay: 0.992 + Math.random() * 0.008,
        id: i
      };
      energyGroup.current.add(energy);
    }

    // 创建咖啡豆粒子系统 - 增加数量和多样性
    const beanGeometry = new THREE.SphereGeometry(0.025, 6, 6);
    const beanMaterial = new THREE.MeshStandardMaterial({
      color: 0x4b2e2a,
      roughness: 0.8,
      metalness: 0.2
    });

    for (let i = 0; i < 100; i++) {
      const bean = new THREE.Mesh(beanGeometry, beanMaterial);
      bean.position.set(
        (Math.random() - 0.5) * 6,
        (Math.random() - 0.5) * 4,
        (Math.random() - 0.5) * 6
      );
      bean.userData = {
        velocity: new THREE.Vector3(
          (Math.random() - 0.5) * 0.025,
          (Math.random() - 0.5) * 0.025,
          (Math.random() - 0.5) * 0.025
        ),
        spin: new THREE.Vector3(
          Math.random() * 0.15,
          Math.random() * 0.15,
          Math.random() * 0.15
        ),
        orbitRadius: Math.random() * 2.5 + 0.5,
        orbitSpeed: 0.015 + Math.random() * 0.025,
        orbitPhase: Math.random() * Math.PI * 2,
        drift: new THREE.Vector3(
          (Math.random() - 0.5) * 0.005,
          (Math.random() - 0.5) * 0.005,
          (Math.random() - 0.5) * 0.005
        ),
        id: i
      };
      beanGroupRef.current.add(bean);
    }

    // 创建蒸汽粒子 - 增加数量和真实感
    const steamMaterial = new THREE.MeshBasicMaterial({
      color: 0xf8f4e3,
      transparent: true,
      opacity: 0.6
    });

    for (let i = 0; i < 35; i++) {
      const steam = new THREE.Mesh(
        new THREE.ConeGeometry(0.012, 0.25, 8),
        steamMaterial
      );
      steam.position.set(
        (Math.random() - 0.5) * 0.4,
        0.4 + Math.random() * 0.6,
        (Math.random() - 0.5) * 0.4
      );
      steam.userData = {
        riseSpeed: 0.01 + Math.random() * 0.02,
        fadeSpeed: 0.005 + Math.random() * 0.01,
        drift: new THREE.Vector3(
          (Math.random() - 0.5) * 0.008,
          0,
          (Math.random() - 0.5) * 0.008
        ),
        id: i
      };
      steamGroupRef.current.add(steam);
    }

    // 创建咖啡杯和托盘
    // 咖啡杯
    const cupGeometry = new THREE.CylinderGeometry(0.25, 0.22, 0.4, 32);
    const cupMaterial = new THREE.MeshStandardMaterial({
      color: "#4b2e2a",
      roughness: 0.85,
      metalness: 0.05
    });
    const cup = new THREE.Mesh(cupGeometry, cupMaterial);
    cup.position.set(0, 0.3, 0);
    coffeeGroupRef.current.add(cup);

    // 杯沿
    const lipGeometry = new THREE.CylinderGeometry(0.23, 0.2, 0.02, 32);
    const lipMaterial = new THREE.MeshStandardMaterial({
      color: "#3e2723",
      roughness: 0.9,
      metalness: 0.0
    });
    const lip = new THREE.Mesh(lipGeometry, lipMaterial);
    lip.position.set(0, 0.3, 0);
    coffeeGroupRef.current.add(lip);

    // 茶托
    const saucerGeometry = new THREE.CylinderGeometry(0.35, 0.35, 0.03, 32);
    const saucerMaterial = new THREE.MeshStandardMaterial({
      color: "#8b4513",
      roughness: 0.7,
      metalness: 0.08
    });
    const saucer = new THREE.Mesh(saucerGeometry, saucerMaterial);
    coffeeGroupRef.current.add(saucer);

    // 创建拉花效果 - 心形奶泡
    const heartShape = new THREE.Shape();
    heartShape.moveTo(0, 0.12 * 0.4);
    heartShape.bezierCurveTo(
      0.12 * 0.5, 0.12 * 0.2,
      0.12 * 0.8, 0.12 * 0.2,
      0.12 * 0.4, 0
    );
    heartShape.bezierCurveTo(
      0.12 * 0.8, -0.12 * 0.2,
      0.12 * 0.5, -0.12 * 0.4,
      0, -0.12 * 0.2
    );
    heartShape.bezierCurveTo(
      -0.12 * 0.5, -0.12 * 0.4,
      -0.12 * 0.8, -0.12 * 0.2,
      -0.12 * 0.4, 0
    );
    heartShape.bezierCurveTo(
      -0.12 * 0.8, 0.12 * 0.2,
      -0.12 * 0.5, 0.12 * 0.2,
      0, 0.12 * 0.4
    );

    const extrudeSettings = {
      steps: 1,
      depth: 0.018,
      bevelEnabled: true,
      bevelThickness: 0.004,
      bevelSize: 0.004,
      bevelOffset: 0,
      bevelSegments: 3
    };

    const heartGeometry = new THREE.ExtrudeGeometry(heartShape, extrudeSettings);
    const heartMaterial = new THREE.MeshStandardMaterial({
      color: 0xf5deb3,
      transparent: true,
      opacity: 0.85,
      roughness: 0.1,
      metalness: 0.0
    });

    const latteArt = new THREE.Mesh(heartGeometry, heartMaterial);
    latteArt.position.set(0, 0.51, 0.01); // 稍微高于咖啡表面
    latteArt.rotation.x = -Math.PI / 2; // 平放在咖啡表面
    coffeeGroupRef.current.add(latteArt);

    // 创建咖啡豆堆
    const beanPileGeometry = new THREE.SphereGeometry(0.02, 4, 4);
    const beanPileMaterial = new THREE.MeshStandardMaterial({
      color: 0x3e2723,
      roughness: 0.9,
      metalness: 0.1
    });

    // 创建一个咖啡豆堆（使用多个小球体堆叠）
    for (let i = 0; i < 60; i++) {
      const beanInPile = new THREE.Mesh(beanPileGeometry, beanPileMaterial);
      // 堆叠在底部形成一个小堆
      const radius = 0.15 + Math.random() * 0.1;
      const angle = Math.random() * Math.PI * 2;
      const height = Math.random() * 0.08;

      beanInPile.position.set(
        Math.sin(angle) * radius,
        -0.55 + height,
        Math.cos(angle) * radius
      );
      beanInPile.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      );
      beanPileRef.current.add(beanInPile);
    }

    return () => {
      // 清理内存
      if (beanGroupRef.current) {
        while (beanGroupRef.current.children.length > 0) {
          beanGroupRef.current.remove(beanGroupRef.current.children[0]);
        }
      }
      if (steamGroupRef.current) {
        while (steamGroupRef.current.children.length > 0) {
          steamGroupRef.current.remove(steamGroupRef.current.children[0]);
        }
      }
      if (energyGroup.current) {
        while (energyGroup.current.children.length > 0) {
          energyGroup.current.remove(energyGroup.current.children[0]);
        }
      }
      if (beanPileRef.current) {
        while (beanPileRef.current.children.length > 0) {
          beanPileRef.current.remove(beanPileRef.current.children[0]);
        }
      }
      if (coffeeGroupRef.current) {
        while (coffeeGroupRef.current.children.length > 0) {
          coffeeGroupRef.current.remove(coffeeGroupRef.current.children[0]);
        }
      }
    };
  }, []);

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();

    // 旋转咖啡杯 - 添加更自然的运动
    if (coffeeGroupRef.current) {
      coffeeGroupRef.current.rotation.y += 0.001 * delta * 60;
      // 添加轻微的摆动效果，模拟放置在表面上的咖啡杯
      coffeeGroupRef.current.rotation.z = Math.sin(time * 0.3) * 0.015;
      coffeeGroupRef.current.rotation.x = Math.sin(time * 0.5) * 0.01;
    }

    // 动画咖啡豆 - 轨道运动 + 随机漂移
    if (beanGroupRef.current) {
      beanGroupRef.current.children.forEach(bean => {
        // 轨道运动
        bean.userData.orbitPhase += bean.userData.orbitSpeed * delta * 60;
        const orbitX = Math.sin(bean.userData.orbitPhase) * bean.userData.orbitRadius;
        const orbitZ = Math.cos(bean.userData.orbitPhase) * bean.userData.orbitRadius;

        // 施加速度
        bean.position.addScaledVector(bean.userData.velocity, delta * 60);

        // 轨道吸引力 - 让豆子围绕中心点运动
        bean.position.x += (orbitX - bean.position.x) * 0.015 * delta * 60;
        bean.position.z += (orbitZ - bean.position.z) * 0.015 * delta * 60;

        // 添加漂移效果
        bean.position.addScaledVector(bean.userData.drift, delta * 60);
        bean.position.y += bean.userData.velocity.y * delta * 60;

        // 旋转 - 让豆子自己旋转
        bean.rotation.x += bean.userData.spin.x * delta * 60;
        bean.rotation.y += bean.userData.spin.y * delta * 60;
        bean.rotation.z += bean.userData.spin.z * delta * 60;

        // 边界反弹 - 增加弹性
        if (Math.abs(bean.position.x) > 3.2) {
          bean.userData.velocity.x *= -0.85;
          bean.position.x = Math.sign(bean.position.x) * 3.2;
        }
        if (Math.abs(bean.position.z) > 3.2) {
          bean.userData.velocity.z *= -0.85;
          bean.position.z = Math.sign(bean.position.z) * 3.2;
        }
        if (bean.position.y < -1.8) {
          bean.userData.velocity.y = Math.abs(bean.userData.velocity.y) * 0.85;
          bean.position.y = -1.8;
        }
        if (bean.position.y > 2.2) {
          bean.userData.velocity.y = -Math.abs(bean.userData.velocity.y) * 0.85;
          bean.position.y = 2.2;
        }

        // 大小脉冲效果
        const scalePulse = 1 + Math.sin(time * 2 + bean.id * 0.5) * 0.05;
        bean.scale.set(scalePulse, scalePulse, scalePulse);
      });
    }

    // 动画蒸汽 - 更真实的上升 and 散去效果
    if (steamGroupRef.current) {
      steamGroupRef.current.children.forEach(steam => {
        // 上升运动
        steam.position.y += steam.userData.riseSpeed * delta * 60;

        // 漂移效果
        steam.position.x += steam.userData.drift.x * delta * 60;
        steam.position.z += steam.userData.drift.z * delta * 60;

        // 逐渐淡出
        steam.material.opacity -= steam.userData.fadeSpeed * delta * 60;

        // 重置如果太高或太淡
        if (steam.position.y > 2.8 || steam.material.opacity <= 0.1) {
          steam.position.set(
            (Math.random() - 0.5) * 0.4,
            0.4 + Math.random() * 0.6,
            (Math.random() - 0.5) * 0.4
          );
          steam.material.opacity = 0.6;
          // 随机化一些属性以增加变化
          steam.userData.riseSpeed = 0.01 + Math.random() * 0.02;
          steam.userData.fadeSpeed = 0.005 + Math.random() * 0.01;
          steam.userData.drift.set(
            (Math.random() - 0.5) * 0.008,
            0,
            (Math.random() - 0.5) * 0.008
          );
        }

        // 添加轻微的摆动
        steam.rotation.y = time * 0.5 + steam.id * 0.1;
      });
    }

    // 能量粒子效果 - 模拟咖啡香气分子运动
    if (energyGroup.current) {
      energyGroup.current.children.forEach(energy => {
        // 更新生命周期
        energy.userData.life *= energy.userData.decay;
        energy.material.opacity = energy.userData.life * 0.8;

        // 移动
        energy.position.addScaledVector(energy.userData.velocity, delta * 60);

        // 重置如果生命值太低
        if (energy.userData.life < 0.05) {
          energy.position.set(
            (Math.random() - 0.5) * 6,
            (Math.random() - 0.5) * 3,
            (Math.random() - 0.5) * 6
          );
          energy.userData.velocity.set(
            (Math.random() - 0.5) * 0.03,
            (Math.random() - 0.5) * 0.03,
            (Math.random() - 0.5) * 0.03
          );
          energy.userData.life = 1.0;
          energy.userData.decay = 0.992 + Math.random() * 0.008;
        }

        // 大小脉冲 - 模拟分子振动
        const pulse = 1 + Math.sin(time * 4 + energy.userData.id * 0.3) * 0.1;
        energy.scale.set(pulse, pulse, pulse);

        // 颜色变化 - 模拟不同香气分子
        const hueShift = Math.sin(time * 0.5 + energy.userData.id * 0.2) * 0.1;
        const baseColor = new THREE.Color(0xff6b35);
        baseColor.offsetHSL(hueShift, 0, 0);
        energy.material.color.copy(baseColor);
      });
    }
  });

  return (
    <group>
      {/* 能量粒子效果 - 模拟咖啡香气分子 */}
      <group ref={energyGroup}>
        {/* 能量粒子将在useEffect中添加 */}
      </group>

      {/* 咖啡豆环绕 - 轨道运动系统 */}
      <group ref={beanGroupRef}>
        {/* 豆子将在useEffect中添加 */}
      </group>

      {/* 中心咖啡设置 */}
      <group ref={coffeeGroupRef} position={[0, 0, 0]}>
        {/* 咖啡杯和托盘及拉花将在useEffect中添加 */}
      </group>

      {/* 从杯中升起的蒸汽 */}
      <group ref={steamGroupRef} position={[0, 0.5, 0]}>
        {/* 蒸汽粒子将在useEffect中添加 */}
      </group>

      {/* 溢出的咖啡豆堆 - 底部装饰 */}
      <group ref={beanPileRef} position={[0, -0.55, 0]}>
        {/* 咖啡豆堆将在useEffect中添加 */}
      </group>
    </group>
  );
};