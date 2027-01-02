import React from 'react';
import { IMAGES } from '../data/content';
import { ResilientImage } from './ResilientImage';

export const GuaranteeSeal: React.FC = () => {
  return (
    <ResilientImage
      src={IMAGES.garantiaSelo}
      width={200}
      height={196}
      alt="Selo de 7 dias de garantia"
      loading="lazy"
      decoding="async"
      fit="contain"
      wrapperClassName="mx-auto w-44 aspect-[200/196] sm:w-48 shrink-0 flex items-center justify-center rounded-2xl"
    />
  );
};
