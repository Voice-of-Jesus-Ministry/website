import { VimDefender } from '../../../components/games/vim-defender/VimDefender';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'VIM Defender | Voice of Jesus Ministry Arcade',
  description: 'Defend the Spark Network through five waves while practicing Vim movement keys and commands.',

  alternates: { canonical: "/arcade/vim-defender" },
};

export default function VimDefenderPage() {
  return <VimDefender />;
}
