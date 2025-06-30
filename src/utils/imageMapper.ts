// Mapeo estático de rutas a require() para evitar require dinámico
// React Native no permite require() con strings dinámicos
export const imagePathToRequire: Record<string, any> = {
  '@/assets/images/miso1.png': require('@/assets/images/miso1.png'),
  '@/assets/images/miso2.png': require('@/assets/images/miso2.png'),
  '@/assets/images/miso3.png': require('@/assets/images/miso3.png'),
  '@/assets/images/miso4.png': require('@/assets/images/miso4.png'),
  '@/assets/images/miso5.png': require('@/assets/images/miso5.png'),
  '@/assets/images/miso6.png': require('@/assets/images/miso6.png'),
  '@/assets/images/exam.png': require('@/assets/images/exam.png'),
  '@/assets/images/speculum.png': require('@/assets/images/speculum.png'),
  '@/assets/images/2030Min.png': require('@/assets/images/2030Min.png'),
  '@/assets/images/aftercare.png': require('@/assets/images/aftercare.png'),
  '@/assets/images/two_pen.png': require('@/assets/images/two_pen.png'),
  '@/assets/images/one_pen.png': require('@/assets/images/one_pen.png'),
  '@/assets/images/rod.png': require('@/assets/images/rod.png'),
  '@/assets/images/abortion_sec_1.png': require('@/assets/images/abortion_sec_1.png'),
  '@/assets/images/medication_abortion.png': require('@/assets/images/medication_abortion.png'),
  '@/assets/images/procedural_abortion.png': require('@/assets/images/procedural_abortion.png'),
  '@/assets/images/menstruacionIcon.png': require('@/assets/images/menstruacionIcon.png'),
  '@/assets/images/stisIcon.png': require('@/assets/images/stisIcon.png'),
  '@/assets/images/sexualityIcon.png': require('@/assets/images/sexualityIcon.png'),
  '@/assets/images/pregnancyIcon.png': require('@/assets/images/pregnancyIcon.png'),
  '@/assets/images/miscarriageIcon.png': require('@/assets/images/miscarriageIcon.png'),
  '@/assets/images/contraceptionIcon.png': require('@/assets/images/contraceptionIcon.png'),
  '@/assets/images/copper_diu.png': require('@/assets/images/copper_diu.png'),
  '@/assets/images/diu.png': require('@/assets/images/diu.png'),
  '@/assets/images/implante.png': require('@/assets/images/implante.png'),
  '@/assets/images/shot.png': require('@/assets/images/shot.png'),
  '@/assets/images/path.png': require('@/assets/images/path.png'),
  '@/assets/images/pill.png': require('@/assets/images/pill.png'),
  '@/assets/images/ring.png': require('@/assets/images/ring.png'),
  '@/assets/images/other_barriers.png': require('@/assets/images/other_barriers.png'),
  '@/assets/images/condom.png': require('@/assets/images/condom.png'),
  '@/assets/images/pull_out.png': require('@/assets/images/pull_out.png'),
  '@/assets/images/trompes.png': require('@/assets/images/trompes.png'),
  '@/assets/images/observation.png': require('@/assets/images/observation.png'),
  '@/assets/images/abstinence.png': require('@/assets/images/abstinence.png'),
  // Agregar más mapeos según sea necesario
};

// Función helper para convertir rutas a require()
export const getImageRequire = (imagePath: string | any): any => {
  if (typeof imagePath === 'string' && imagePath.includes('@/assets/images/')) {
    return imagePathToRequire[imagePath] || imagePath;
  }
  return imagePath;
}; 