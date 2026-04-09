export type CropType = 'CROP_1' | 'CROP_2' | 'CROP_3';

export interface CropDef {
  id: CropType;
  name: string;
  cost: number;
  timeToGrow: number; // in seconds
  reward: number;
  icon: string;
  description: string;
}

export const CROPS: Record<CropType, CropDef> = {
  CROP_1: {
    id: 'CROP_1',
    name: 'Mầm Xanh',
    cost: 1,
    timeToGrow: 60, // 1 phút
    reward: 2,
    icon: '🌱',
    description: 'Cây dễ trồng, lớn nhanh nhưng lợi nhuận thấp.',
  },
  CROP_2: {
    id: 'CROP_2',
    name: 'Cây Trưởng Thành',
    cost: 5,
    timeToGrow: 300, // 5 phút
    reward: 15,
    icon: '🌿',
    description: 'Cây trung bình, mang lại lợi nhuận khá tốt.',
  },
  CROP_3: {
    id: 'CROP_3',
    name: 'Cây Cổ Thụ',
    cost: 20,
    timeToGrow: 1800, // 30 phút
    reward: 100,
    icon: '🌳',
    description: 'Cây cổ thụ tốn nhiều thời gian nhưng lợi nhuận khổng lồ.',
  },
};
