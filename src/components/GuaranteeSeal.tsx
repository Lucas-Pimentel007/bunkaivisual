import React from 'react';
import { IMAGES } from '../data/content';
import { ResilientImage } from './ResilientImage';

export const GuaranteeSeal: React.FC = () => {
  return (
    <ResilientImage
      src={IMAGES.garantiaSelo}
      alt="Selo de 7 dias de garantia"
      loading="lazy"
      fit="contain"
      wrapperClassName="mx-auto w-44 h-44 sm:w-48 sm:h-48 shrink-0 flex items-center justify-center rounded-2xl"
    />
  );
};
