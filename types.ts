import type { Ad, FilterOption, Shop } from './types';

export const SHOPS_CSV_URL = import.meta.env.VITE_SHOPS_CSV_URL?.trim() ?? '';
export const ADS_CSV_URL = import.meta.env.VITE_ADS_CSV_URL?.trim() ?? '';
export const GA_MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim() ?? '';
export const ENABLE_ANALYTICS = import.meta.env.VITE_ENABLE_ANALYTICS === 'true';

export const AREA_FILTERS: FilterOption[] = [
  { value: 'all', label: 'すべて' },
  { value: '六甲', label: '六甲' },
  { value: '六甲道', label: '六甲道' },
  { value: '新在家', label: '新在家' },
  { value: '御影', label: '御影' },
];

export const PURPOSE_FILTERS: FilterOption[] = [
  { value: 'all', label: 'なんでも' },
  { value: 'dinner', label: 'ご飯' },
  { value: 'izakaya', label: '飲み' },
  { value: 'ramen', label: 'ラーメン' },
  { value: 'cafe', label: 'カフェ' },
  { value: 'cheap', label: '安い' },
];

export const CATEGORY_LABELS: Record<string, string> = {
  dinner: 'ご飯',
  izakaya: '飲み',
  ramen: 'ラーメン',
  cafe: 'カフェ',
  cheap: '安い',
};

export const SAMPLE_SHOPS: Shop[] = [
  {
    id: 'sample-rokko-shokudo',
    name: '六甲食堂テスト',
    area: '六甲',
    category: 'dinner',
    tags: ['安い', '大人数', '山側'],
    description: '授業終わりに寄りやすい、定食気分の日向けのテスト店舗です。',
    googleMapUrl: 'https://www.google.com/maps/search/?api=1&query=%E5%85%AD%E7%94%B2%20%E9%A3%B2%E9%A3%9F%E5%BA%97',
    weight: 3,
    isActive: true,
  },
  {
    id: 'sample-rokkomichi-sakaba',
    name: '六甲道酒場テスト',
    area: '六甲道',
    category: 'izakaya',
    tags: ['飲み', '駅近', '友達'],
    description: '六甲道駅の近くで軽く飲みたいときのテスト店舗です。',
    googleMapUrl: 'https://www.google.com/maps/search/?api=1&query=%E5%85%AD%E7%94%B2%E9%81%93%20%E5%B1%85%E9%85%92%E5%B1%8B',
    weight: 2,
    isActive: true,
  },
  {
    id: 'sample-yamagawa-ramen',
    name: '山側ラーメンテスト',
    area: '六甲',
    category: 'ramen',
    tags: ['ラーメン', '夜', '一人'],
    description: '迷ったら麺、という日に回したいテスト店舗です。',
    googleMapUrl: 'https://www.google.com/maps/search/?api=1&query=%E7%A5%9E%E6%88%B8%E5%A4%A7%E5%AD%A6%20%E3%83%A9%E3%83%BC%E3%83%A1%E3%83%B3',
    weight: 1,
    isActive: true,
  },
  {
    id: 'sample-ekimae-cafe',
    name: '駅前カフェテスト',
    area: '六甲道',
    category: 'cafe',
    tags: ['カフェ', '駅近', '作業'],
    description: '少し休む、話す、作業する、どれにも使えるテスト店舗です。',
    googleMapUrl: 'https://www.google.com/maps/search/?api=1&query=%E5%85%AD%E7%94%B2%E9%81%93%20%E3%82%AB%E3%83%95%E3%82%A7',
    weight: 1,
    isActive: true,
  },
  {
    id: 'sample-shinzaike-kitchen',
    name: '新在家キッチンテスト',
    area: '新在家',
    category: 'dinner',
    tags: ['安い', '駅近', 'がっつり'],
    description: '阪神方面に降りた日の候補にしたいテスト店舗です。',
    googleMapUrl: 'https://www.google.com/maps/search/?api=1&query=%E6%96%B0%E5%9C%A8%E5%AE%B6%20%E9%A3%B2%E9%A3%9F%E5%BA%97',
    weight: 2,
    isActive: true,
  },
  {
    id: 'sample-mikage-bowl',
    name: '御影どんぶりテスト',
    area: '御影',
    category: 'cheap',
    tags: ['安い', '一人', '早い'],
    description: 'サクッと食べて帰りたい日に合うテスト店舗です。',
    googleMapUrl: 'https://www.google.com/maps/search/?api=1&query=%E5%BE%A1%E5%BD%B1%20%E9%A3%B2%E9%A3%9F%E5%BA%97',
    weight: 1,
    isActive: true,
  },
];

export const SAMPLE_ADS: Ad[] = [
  {
    id: 'sample-top-ad',
    title: 'サンプルPR枠',
    imageUrl: '/sample-ad-top.svg',
    linkUrl: 'https://www.kobe-u.ac.jp/',
    position: 'top',
    isActive: true,
  },
  {
    id: 'sample-bottom-ad',
    title: '下部サンプル広告',
    imageUrl: '/sample-ad-bottom.svg',
    linkUrl: 'https://www.kobe-u.ac.jp/',
    position: 'bottom',
    isActive: true,
  },
];
