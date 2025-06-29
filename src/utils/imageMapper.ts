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
  // Agregar más mapeos según sea necesario
};

// Función helper para convertir rutas a require()
export const getImageRequire = (imagePath: string | any): any => {
  if (typeof imagePath === 'string' && imagePath.includes('@/assets/images/')) {
    return imagePathToRequire[imagePath] || imagePath;
  }
  return imagePath;
}; 