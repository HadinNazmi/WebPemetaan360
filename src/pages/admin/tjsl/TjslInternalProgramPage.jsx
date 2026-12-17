import React from 'react';
import { useParams } from 'react-router-dom';
import TjslInternalProgramBoard from '../../../components/admin/tjsl/TjslInternalProgramBoard.jsx';

const SLUG_TO_KELOMPOK = {
  terprogram: 'TJSL Terprogram',
  'tidak-terprogram': 'TJSL Tidak Terprogram',
  support: 'Support',
};

export default function TjslInternalProgramPage() {
  const { kelompok } = useParams();
  const lockedKelompok = SLUG_TO_KELOMPOK[kelompok] || '';

  return <TjslInternalProgramBoard readOnly={false} lockedKelompok={lockedKelompok} />;
}
