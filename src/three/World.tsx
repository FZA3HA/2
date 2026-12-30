import type { StationId } from '../lib/worlds';
import type { WorldProps } from './types';
import { SkyvWorld } from './worlds/SkyvWorld';
import { DentalWorld } from './worlds/DentalWorld';
import { WeddingWorld } from './worlds/WeddingWorld';
import { ImsakiyahWorld } from './worlds/ImsakiyahWorld';
import { OperatorWorld } from './worlds/OperatorWorld';
import { TransmissionWorld } from './worlds/TransmissionWorld';

interface WorldPropsWithStation extends WorldProps {
  station: StationId;
}

/** Scene manager: mounts exactly one world at a time. */
export function World({ station, quality, reduced }: WorldPropsWithStation) {
  switch (station) {
    case 'skyv':
      return <SkyvWorld quality={quality} reduced={reduced} />;
    case 'one-dental-lab':
      return <DentalWorld quality={quality} reduced={reduced} />;
    case 'wedding-invitation':
      return <WeddingWorld quality={quality} reduced={reduced} />;
    case 'imsakiyah':
      return <ImsakiyahWorld quality={quality} reduced={reduced} />;
    case 'operator':
      return <OperatorWorld quality={quality} reduced={reduced} />;
    case 'transmission':
      return <TransmissionWorld quality={quality} reduced={reduced} />;
    default:
      return <SkyvWorld quality={quality} reduced={reduced} />;
  }
}
